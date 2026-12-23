
param([string]$Root = (Split-Path -Parent $PSScriptRoot))
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$inputFile = Join-Path $Root "assets/models/female_reproductive_system.glb"
$outputFile = Join-Path $Root "assets/models/female_reproductive_web.glb"
$bytes = [IO.File]::ReadAllBytes($inputFile)
if ([Text.Encoding]::ASCII.GetString($bytes,0,4) -ne "glTF") { throw "GLB không hợp lệ" }
$jsonLength = [BitConverter]::ToInt32($bytes,12)
$doc = [Text.Encoding]::UTF8.GetString($bytes,20,$jsonLength) | ConvertFrom-Json
$binaryStart = 28 + $jsonLength
$imageViews = @{}
foreach ($image in $doc.images) {
  if ($image.mimeType -eq "image/png") { $imageViews[[int]$image.bufferView] = $true }
}
$binary = New-Object IO.MemoryStream
for ($i=0; $i -lt $doc.bufferViews.Count; $i++) {
  $view = $doc.bufferViews[$i]
  if ($view.buffer -ne 0) { throw "Chỉ hỗ trợ một buffer" }
  $offset = if ($null -eq $view.byteOffset) { 0 } else { [int]$view.byteOffset }
  $length = [int]$view.byteLength
  $data = New-Object byte[] $length
  [Array]::Copy($bytes,($binaryStart+$offset),$data,0,$length)
  if ($imageViews.ContainsKey($i)) {
    $source = New-Object IO.MemoryStream(,$data)
    $picture = [Drawing.Image]::FromStream($source)
    try {
      if ($picture.Width -gt 384 -or $picture.Height -gt 384) {
        $ratio = [Math]::Min(384.0/$picture.Width,384.0/$picture.Height)
        $width = [Math]::Max(1,[int]($picture.Width*$ratio))
        $height = [Math]::Max(1,[int]($picture.Height*$ratio))
        $bitmap = New-Object Drawing.Bitmap($width,$height,[Drawing.Imaging.PixelFormat]::Format32bppArgb)
        $graphics = [Drawing.Graphics]::FromImage($bitmap)
        try {
          $graphics.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
          $graphics.DrawImage($picture,0,0,$width,$height)
          $encoded = New-Object IO.MemoryStream
          try { $bitmap.Save($encoded,[Drawing.Imaging.ImageFormat]::Png); $data = $encoded.ToArray() }
          finally { $encoded.Dispose() }
        } finally { $graphics.Dispose(); $bitmap.Dispose() }
      }
    } finally { $picture.Dispose(); $source.Dispose() }
  }
  while (($binary.Position % 4) -ne 0) { $binary.WriteByte(0) }
  $view | Add-Member -NotePropertyName byteOffset -NotePropertyValue ([int]$binary.Position) -Force
  $view.byteLength = $data.Length
  $binary.Write($data,0,$data.Length)
}
$doc.buffers[0].byteLength = [int]$binary.Length
$json = [Text.Encoding]::UTF8.GetBytes(($doc | ConvertTo-Json -Depth 100 -Compress))
$out = New-Object IO.MemoryStream
$writer = New-Object IO.BinaryWriter($out)
try {
  $jsonPad = (4-($json.Length % 4)) % 4
  $binPad = (4-($binary.Length % 4)) % 4
  $writer.Write([Text.Encoding]::ASCII.GetBytes("glTF"))
  $writer.Write([int]2)
  $writer.Write([int](28+$json.Length+$jsonPad+$binary.Length+$binPad))
  $writer.Write([int]($json.Length+$jsonPad))
  $writer.Write([Text.Encoding]::ASCII.GetBytes("JSON"))
  $writer.Write($json)
  for($i=0;$i -lt $jsonPad;$i++) { $writer.Write([byte]32) }
  $writer.Write([int]($binary.Length+$binPad))
  $writer.Write([Text.Encoding]::ASCII.GetBytes("BIN"))
  $writer.Write([byte]0)
  $writer.Write($binary.ToArray())
  for($i=0;$i -lt $binPad;$i++) { $writer.Write([byte]0) }
  [IO.File]::WriteAllBytes($outputFile,$out.ToArray())
} finally { $writer.Dispose(); $binary.Dispose(); $out.Dispose() }
Get-Item -LiteralPath $outputFile | Select-Object Name,Length

