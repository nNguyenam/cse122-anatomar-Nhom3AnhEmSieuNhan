/* ============================================================
   MAP — Bản đồ hệ tuần hoàn tương tác
   ------------------------------------------------------------
   - Hai khung nhìn: hình cơ thể (bodySvg) và sơ đồ tuần hoàn
     kép (schematicSvg). Mỗi cấu trúc là một <g class="struct"
     data-struct="..."> để tô sáng và gắn sự kiện.
   - Phóng to/thu nhỏ + kéo để di chuyển bằng cách đổi transform của
     <g class="viewport">; tooltip lấy dữ liệu từ MAP_STRUCTURES.
   ============================================================ */

const AtlasMap = {
  state: { scale: 1, tx: 0, ty: 0, view: "body", selected: null, mode: "hover", dragging: false },
  VB: { body: { w: 460, h: 780 }, schematic: { w: 460, h: 620 } },

  /* ---------- Helpers dựng SVG ---------- */
  label(x, y, text, leaderTo) {
    const w = text.length * 6.8 + 16;
    const leader = leaderTo ? `<path class="leader" d="M${x - 8} ${y} L${leaderTo[0]} ${leaderTo[1]}"/>` : "";
    return `${leader}<rect class="struct-label-bg" x="${x - 8}" y="${y - 14}" width="${w}" height="21" rx="6"/>
      <text class="struct-label" x="${x}" y="${y + 1}">${text}</text>`;
  },
  labelLeft(x, y, text, leaderTo) {
    const w = text.length * 6.8 + 16;
    const leader = leaderTo ? `<path class="leader" d="M${x + w - 8} ${y} L${leaderTo[0]} ${leaderTo[1]}"/>` : "";
    return `${leader}<rect class="struct-label-bg" x="${x - 8}" y="${y - 14}" width="${w}" height="21" rx="6"/>
      <text class="struct-label" x="${x}" y="${y + 1}">${text}</text>`;
  },
  flow(d, color = "rgba(255,255,255,0.9)") {
    return `<path class="flow-line" d="${d}" fill="none" stroke="${color}" stroke-width="2.4" pointer-events="none"/>`;
  },
  struct(id, inner, aria) {
    return `<g class="struct" id="struct-${id}" data-struct="${id}" tabindex="0" role="button" aria-label="${aria}">${inner}</g>`;
  },

  /* ---------- Khung nhìn 1: hình cơ thể ---------- */
  bodySvg() {
    const silhouette = `
      <g id="body-silhouette" aria-hidden="true">
        <ellipse cx="230" cy="62" rx="36" ry="42" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="2"/>
        <rect x="214" y="96" width="32" height="28" fill="#e9e2d2"/>
        <path d="M230 118 C270 118 300 124 312 134 C322 142 322 160 318 180 L306 250 C302 282 300 300 302 330 L306 392 C306 410 296 420 280 420 L180 420 C164 420 154 410 154 392 L158 330 C160 300 158 282 154 250 L142 180 C138 160 138 142 148 134 C160 124 190 118 230 118 Z" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="2"/>
        <path d="M156 142 C130 162 122 222 116 272 C112 312 108 352 106 386" fill="none" stroke="#e9e2d2" stroke-width="27" stroke-linecap="round"/>
        <path d="M304 142 C330 162 338 222 344 272 C348 312 352 352 354 386" fill="none" stroke="#e9e2d2" stroke-width="27" stroke-linecap="round"/>
        <circle cx="105" cy="398" r="14" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="1.5"/>
        <circle cx="355" cy="398" r="14" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="1.5"/>
        <path d="M196 418 C192 500 188 580 186 660 L184 700" fill="none" stroke="#e9e2d2" stroke-width="35" stroke-linecap="round"/>
        <path d="M264 418 C268 500 272 580 274 660 L276 700" fill="none" stroke="#e9e2d2" stroke-width="35" stroke-linecap="round"/>
        <ellipse cx="180" cy="712" rx="21" ry="10" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="1.5"/>
        <ellipse cx="280" cy="712" rx="21" ry="10" fill="#e9e2d2" stroke="#cfc4ae" stroke-width="1.5"/>
      </g>`;

    /* Vòng hệ thống — chú thích nét đứt (đặt dưới các mạch) */
    const systemicLoop = this.struct("tuan-hoan-he-thong", `
      <path class="shape" d="M206 262 C168 320 164 520 180 690 L282 690 C298 520 294 320 262 262" fill="none" stroke="#8e44ad" stroke-width="2.6" stroke-dasharray="9 7" opacity="0.85"/>
      <path class="hit" d="M206 262 C168 320 164 520 180 690 L282 690 C298 520 294 320 262 262" fill="none" stroke="transparent" stroke-width="16"/>
      ${this.label(336, 478, "Vòng hệ thống", [293, 478])}`,
      "Vòng hệ thống (đại tuần hoàn): nối tim trái với toàn thân và tim phải. Nhấn để xem chi tiết.");

    /* Phổi */
    const lungs = this.struct("phoi", `
      <path class="shape" d="M206 150 C186 152 172 172 170 200 C168 232 176 258 194 264 C206 268 212 258 212 240 L212 162 C212 154 210 150 206 150 Z" fill="#cfe6f4" stroke="#1b7fbf" stroke-width="2.2"/>
      <path class="shape" d="M254 150 C274 152 288 172 290 200 C292 232 284 258 266 264 C254 268 248 258 248 240 L248 162 C248 154 250 150 254 150 Z" fill="#cfe6f4" stroke="#1b7fbf" stroke-width="2.2"/>
      <path d="M182 180 q8 10 0 20 M194 172 q8 12 0 24 M270 176 q8 12 0 24 M280 186 q7 10 0 20" stroke="#8fc4e4" stroke-width="2" fill="none" pointer-events="none"/>
      ${this.labelLeft(28, 168, "Phổi", [169, 192])}`,
      "Phổi: nơi máu nhận oxy và thải CO2. Nhấn để xem chi tiết.");

    /* Vòng phổi — động mạch phổi (xanh) + tĩnh mạch phổi (đỏ) */
    const pulmonaryLoop = this.struct("tuan-hoan-phoi", `
      <ellipse class="shape" cx="238" cy="203" rx="76" ry="62" fill="none" stroke="#1b7fbf" stroke-width="2.2" stroke-dasharray="8 6" opacity="0.75"/>
      <path class="shape" d="M236 192 C230 176 214 172 200 178" fill="none" stroke="#2b5fc7" stroke-width="6"/>
      <path class="shape" d="M240 190 C248 174 262 170 276 176" fill="none" stroke="#2b5fc7" stroke-width="6"/>
      ${this.flow("M236 192 C230 176 214 172 200 178")}
      ${this.flow("M240 190 C248 174 262 170 276 176")}
      <path class="shape" d="M204 232 C216 238 226 232 232 222" fill="none" stroke="#c8323c" stroke-width="5.5"/>
      <path class="shape" d="M278 230 C266 238 256 232 250 222" fill="none" stroke="#c8323c" stroke-width="5.5"/>
      ${this.flow("M204 232 C216 238 226 232 232 222")}
      ${this.flow("M278 230 C266 238 256 232 250 222")}
      <ellipse class="hit" cx="238" cy="203" rx="76" ry="62" fill="none" stroke="transparent" stroke-width="13"/>
      ${this.label(352, 130, "Vòng phổi", [302, 162])}`,
      "Vòng phổi (tiểu tuần hoàn): tim phải đến phổi rồi về tim trái. Nhấn để xem chi tiết.");

    /* Tĩnh mạch hệ thống (xanh) — vẽ trước động mạch */
    const veins = this.struct("tinh-mach", `
      <path class="shape" d="M218 96 L216 160 L220 190" fill="none" stroke="#2b5fc7" stroke-width="6"/>
      <path class="shape" d="M246 96 C246 120 234 140 220 154" fill="none" stroke="#2b5fc7" stroke-width="5"/>
      <path class="shape" d="M100 384 C104 348 108 310 112 272 C118 226 126 176 148 158 C162 148 188 150 212 166" fill="none" stroke="#2b5fc7" stroke-width="5.5"/>
      <path class="shape" d="M362 386 C358 350 354 312 350 274 C344 228 336 178 314 160 C298 148 254 150 224 168" fill="none" stroke="#2b5fc7" stroke-width="5.5"/>
      <path class="shape" d="M180 668 L186 520 L192 400 C196 376 206 360 212 344 L214 200" fill="none" stroke="#2b5fc7" stroke-width="6.5"/>
      <path class="shape" d="M286 668 L278 520 L270 400 C264 376 240 360 214 344" fill="none" stroke="#2b5fc7" stroke-width="5.5"/>
      ${this.flow("M180 668 L186 520 L192 400 C196 376 206 360 212 344 L214 200")}
      ${this.flow("M100 384 C104 348 108 310 112 272 C118 226 126 176 148 158 C162 148 188 150 212 166")}
      ${this.flow("M218 96 L216 160 L220 190")}
      <path class="hit" d="M214 344 L214 200 M180 668 L192 400 M286 668 L270 400 M100 384 C108 300 126 176 148 158 M362 386 C354 300 336 178 314 160" fill="none" stroke="transparent" stroke-width="14"/>
      ${this.labelLeft(24, 306, "Tĩnh mạch chủ", [212, 306])}`,
      "Tĩnh mạch hệ thống: đưa máu nghèo oxy về tâm nhĩ phải. Nhấn để xem chi tiết.");

    /* Động mạch hệ thống (đỏ) */
    const arteries = this.struct("dong-mach", `
      <path class="shape" d="M248 190 C250 168 252 152 240 146 C230 142 224 150 224 164 L224 336" fill="none" stroke="#c8323c" stroke-width="7"/>
      <path class="shape" d="M224 336 C224 356 210 372 202 396 L196 520 L190 668" fill="none" stroke="#c8323c" stroke-width="5.5"/>
      <path class="shape" d="M224 336 C226 356 244 372 254 396 L262 520 L268 668" fill="none" stroke="#c8323c" stroke-width="5.5"/>
      <path class="shape" d="M236 148 C232 128 226 116 224 96" fill="none" stroke="#c8323c" stroke-width="4.5"/>
      <path class="shape" d="M242 148 C244 128 244 116 244 96" fill="none" stroke="#c8323c" stroke-width="4.5"/>
      <path class="shape" d="M232 152 C200 142 172 142 158 150 C136 168 128 224 122 272 C118 312 112 350 110 382" fill="none" stroke="#c8323c" stroke-width="5"/>
      <path class="shape" d="M246 150 C280 140 300 142 306 152 C328 170 336 226 342 274 C346 314 350 352 352 384" fill="none" stroke="#c8323c" stroke-width="5"/>
      ${this.flow("M248 190 C250 168 252 152 240 146 C230 142 224 150 224 164 L224 336 C224 356 210 372 202 396 L196 520 L190 668")}
      ${this.flow("M224 336 C226 356 244 372 254 396 L262 520 L268 668")}
      ${this.flow("M232 152 C200 142 172 142 158 150 C136 168 128 224 122 272 C118 312 112 350 110 382")}
      ${this.flow("M236 148 C232 128 226 116 224 96")}
      <path class="hit" d="M224 164 L224 336 M202 396 L190 668 M254 396 L268 668 M158 150 C136 168 128 224 122 272 M306 152 C328 170 336 226 342 274" fill="none" stroke="transparent" stroke-width="14"/>
      ${this.label(362, 306, "Động mạch chủ", [228, 306])}`,
      "Động mạch hệ thống: dẫn máu giàu oxy rời tim trái. Nhấn để xem chi tiết.");

    /* Mao mạch (tím) — các đám ở đầu, tay, bụng, chân */
    const capillaries = this.struct("mao-mach", `
      <g class="shape" stroke="#8e44ad" stroke-width="2.6" fill="none" stroke-linecap="round">
        <path d="M212 46 q9 -10 18 0 q9 10 18 0"/>
        <path d="M212 60 q9 -10 18 0 q9 10 18 0"/>
        <path d="M220 74 q10 -9 20 0"/>
        <path d="M96 392 q6 -8 12 0 q6 8 12 0 M98 404 q6 -8 12 0"/>
        <path d="M346 392 q6 -8 12 0 q6 8 12 0 M350 404 q6 -8 12 0"/>
        <path d="M208 292 q11 -9 22 0 q11 9 22 0"/>
        <path d="M208 306 q11 -9 22 0 q11 9 22 0"/>
        <path d="M170 706 q8 -8 16 0 q8 8 16 0"/>
        <path d="M266 706 q8 -8 16 0 q8 8 16 0"/>
        <path d="M180 196 q7 -7 14 0 M182 212 q7 -7 14 0"/>
        <path d="M266 196 q7 -7 14 0 M268 212 q7 -7 14 0"/>
      </g>
      <g class="hit" stroke="transparent" stroke-width="13" fill="none">
        <path d="M212 53 h36 M212 67 h36"/>
        <path d="M96 398 h24 M346 398 h24"/>
        <path d="M208 299 h44"/>
        <path d="M170 710 h32 M266 710 h32"/>
      </g>
      ${this.labelLeft(24, 44, "Mao mạch", [211, 52])}`,
      "Mao mạch: mạng trao đổi chất ở đầu, tay, bụng, chân và phổi. Nhấn để xem chi tiết.");

    /* Tim */
    const heart = this.struct("tim", `
      <path class="shape heart-beat" d="M226 186 C214 190 208 204 212 220 C216 240 234 254 252 258 C262 260 270 252 272 240 C276 222 274 200 262 190 C252 182 238 182 226 186 Z" fill="url(#grad-heart)" stroke="#8e1f2c" stroke-width="2.5"/>
      <path d="M238 190 C236 206 240 226 250 244" stroke="#8e1f2c" stroke-width="1.4" fill="none" opacity="0.55" pointer-events="none"/>
      <path d="M214 210 C230 214 252 214 271 208" stroke="#8e1f2c" stroke-width="1.4" fill="none" opacity="0.55" pointer-events="none"/>
      <rect class="focus-ring" x="204" y="178" width="76" height="88" rx="14"/>
      ${this.label(368, 214, "Tim", [273, 224])}`,
      "Tim: máy bơm bốn buồng ở giữa lồng ngực, lệch trái. Nhấn để xem chi tiết.");

    /* Hệ dẫn truyền (hổ phách) — nằm trong tim */
    const conduction = this.struct("he-dan-truyen", `
      <g class="shape">
        <circle cx="228" cy="196" r="5" fill="#d98e04" stroke="#9a6602" stroke-width="1.6"/>
        <circle cx="238" cy="214" r="4.4" fill="#d98e04" stroke="#9a6602" stroke-width="1.6"/>
        <path d="M238 218 L244 232 M244 232 C238 242 232 248 226 252 M244 232 C250 242 256 248 260 250" stroke="#d98e04" stroke-width="2.6" fill="none"/>
        <path d="M226 252 l-6 4 M226 252 l-2 7 M260 250 l6 4 M260 250 l2 7" stroke="#d98e04" stroke-width="1.8"/>
        <path d="M230 199 C233 204 235 208 237 211" stroke="#f2b53c" stroke-width="1.6" stroke-dasharray="3 3" fill="none"/>
      </g>
      <circle class="hit" cx="240" cy="222" r="24" fill="transparent"/>
      ${this.labelLeft(20, 240, "Hệ dẫn truyền", [218, 224])}`,
      "Hệ dẫn truyền tim: nút SA, nút AV, bó His, sợi Purkinje. Nhấn để xem chi tiết.");

    return `<svg class="atlas-svg" id="atlas-body" viewBox="0 0 460 780" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Bản đồ hệ tuần hoàn trên hình cơ thể người">
      <defs>
        <linearGradient id="grad-heart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#e0525c"/><stop offset="1" stop-color="#a92832"/>
        </linearGradient>
      </defs>
      <g class="viewport">
        ${silhouette}
        ${systemicLoop}
        ${lungs}
        ${veins}
        ${arteries}
        ${capillaries}
        ${pulmonaryLoop}
        ${heart}
        ${conduction}
      </g>
    </svg>`;
  },

  /* ---------- Khung nhìn 2: sơ đồ tuần hoàn kép ---------- */
  schematicSvg() {
    const d = `<defs>
      <marker id="sc-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#c8323c"/></marker>
      <marker id="sc-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2b5fc7"/></marker>
    </defs>`;

    const lungBox = this.struct("phoi", `
      <rect class="shape" x="140" y="34" width="180" height="78" rx="14" fill="#e4f2fa" stroke="#1b7fbf" stroke-width="2.5"/>
      <text class="struct-label" x="230" y="60" text-anchor="middle" font-size="14">PHỔI</text>
      <text class="struct-label" x="230" y="78" text-anchor="middle" font-size="10.5" fill="#135f8f">trao đổi khí tại phế nang</text>
      ${this.label(344, 52, "Phổi")}`,
      "Phổi: trạm nạp oxy của vòng tiểu tuần hoàn.");

    const bodyBox = this.struct("tuan-hoan-he-thong", `
      <rect class="shape" x="140" y="486" width="180" height="78" rx="14" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2.5"/>
      <text class="struct-label" x="230" y="512" text-anchor="middle" font-size="14" fill="#5e2d75">CƠ THỂ</text>
      <text class="struct-label" x="230" y="530" text-anchor="middle" font-size="10.5" fill="#5e2d75">não · cơ · tạng · chi</text>
      <ellipse class="shape" cx="230" cy="420" rx="150" ry="118" fill="none" stroke="#8e44ad" stroke-width="2" stroke-dasharray="9 7" opacity="0.6"/>
      <ellipse class="hit" cx="230" cy="420" rx="150" ry="118" fill="none" stroke="transparent" stroke-width="14"/>
      ${this.label(352, 560, "Vòng hệ thống")}`,
      "Vòng hệ thống (đại tuần hoàn): tim trái bơm máu nuôi cơ thể, máu về tim phải.");

    const capBeds = this.struct("mao-mach", `
      <g class="shape" stroke="#8e44ad" stroke-width="2.6" fill="none" stroke-linecap="round">
        <path d="M166 96 q9 -9 18 0 q9 9 18 0 q9 -9 18 0 q9 9 18 0 q9 -9 18 0 q9 9 18 0"/>
        <path d="M166 546 q9 -9 18 0 q9 9 18 0 q9 -9 18 0 q9 9 18 0 q9 -9 18 0 q9 9 18 0"/>
      </g>
      <path class="hit" d="M166 96 h128 M166 546 h128" stroke="transparent" stroke-width="14" fill="none"/>
      ${this.labelLeft(20, 100, "Mao mạch phổi", [164, 96])}
      ${this.labelLeft(20, 550, "Mao mạch mô", [164, 546])}`,
      "Mao mạch: nơi trao đổi khí và chất, ở phổi và khắp cơ thể.");

    const pulmonary = this.struct("tuan-hoan-phoi", `
      <path class="shape" d="M180 300 C120 262 118 162 162 116" fill="none" stroke="#2b5fc7" stroke-width="7" marker-end="url(#sc-b)"/>
      ${this.flow("M180 300 C120 262 118 162 162 116")}
      <path class="shape" d="M298 116 C342 162 340 222 280 250" fill="none" stroke="#c8323c" stroke-width="7" marker-end="url(#sc-r)"/>
      ${this.flow("M298 116 C342 162 340 222 280 250")}
      <ellipse class="shape" cx="230" cy="182" rx="150" ry="112" fill="none" stroke="#1b7fbf" stroke-width="2" stroke-dasharray="9 7" opacity="0.55"/>
      <ellipse class="hit" cx="230" cy="182" rx="150" ry="112" fill="none" stroke="transparent" stroke-width="14"/>
      <text class="struct-label" x="34" y="196" fill="#1b3e85">ĐM phổi</text>
      <text class="struct-label" x="34" y="212" font-size="10" fill="#1b3e85">(nghèo O₂)</text>
      <text class="struct-label" x="356" y="196" fill="#8e1f2c">TM phổi</text>
      <text class="struct-label" x="356" y="212" font-size="10" fill="#8e1f2c">(giàu O₂)</text>
      ${this.label(352, 66, "Vòng phổi")}`,
      "Vòng phổi: thất phải → động mạch phổi → phổi → tĩnh mạch phổi → nhĩ trái.");

    const aorta = this.struct("dong-mach", `
      <path class="shape" d="M282 360 C342 400 342 442 302 482" fill="none" stroke="#c8323c" stroke-width="8" marker-end="url(#sc-r)"/>
      ${this.flow("M282 360 C342 400 342 442 302 482")}
      <path class="hit" d="M282 360 C342 400 342 442 302 482" fill="none" stroke="transparent" stroke-width="18"/>
      <text class="struct-label" x="352" y="420" fill="#8e1f2c">ĐM chủ</text>
      <text class="struct-label" x="352" y="436" font-size="10" fill="#8e1f2c">(giàu O₂)</text>`,
      "Động mạch chủ: dẫn máu giàu oxy từ thất trái đi toàn thân.");

    const cava = this.struct("tinh-mach", `
      <path class="shape" d="M160 482 C118 442 118 300 176 254" fill="none" stroke="#2b5fc7" stroke-width="8" marker-end="url(#sc-b)"/>
      ${this.flow("M160 482 C118 442 118 300 176 254")}
      <path class="hit" d="M160 482 C118 442 118 300 176 254" fill="none" stroke="transparent" stroke-width="18"/>
      <text class="struct-label" x="34" y="420" fill="#1b3e85">TM chủ</text>
      <text class="struct-label" x="34" y="436" font-size="10" fill="#1b3e85">(nghèo O₂)</text>`,
      "Tĩnh mạch chủ: thu máu nghèo oxy từ cơ thể về nhĩ phải.");

    const heart = this.struct("tim", `
      <rect class="shape" x="150" y="240" width="160" height="122" rx="14" fill="#fff" stroke="#16283c" stroke-width="2.5"/>
      <rect class="shape" x="156" y="246" width="70" height="50" rx="8" fill="#dbe6f8"/>
      <rect class="shape" x="156" y="302" width="70" height="54" rx="8" fill="#c9d8f2"/>
      <rect class="shape" x="234" y="246" width="70" height="50" rx="8" fill="#f8dfe0"/>
      <rect class="shape" x="234" y="302" width="70" height="54" rx="8" fill="#f3c3c7"/>
      <line x1="230" y1="240" x2="230" y2="362" stroke="#16283c" stroke-width="2"/>
      <text class="struct-label" x="191" y="274" text-anchor="middle" font-size="11" fill="#1b3e85">Nhĩ phải</text>
      <text class="struct-label" x="191" y="332" text-anchor="middle" font-size="11" fill="#1b3e85">Thất phải</text>
      <text class="struct-label" x="269" y="274" text-anchor="middle" font-size="11" fill="#8e1f2c">Nhĩ trái</text>
      <text class="struct-label" x="269" y="332" text-anchor="middle" font-size="11" fill="#8e1f2c">Thất trái</text>
      <text class="struct-label" x="230" y="382" text-anchor="middle" font-size="10.5" fill="#6b7d90">TIM — nhìn từ trước</text>`,
      "Tim bốn buồng: nhĩ phải, thất phải, nhĩ trái, thất trái.");

    const conduction = this.struct("he-dan-truyen", `
      <g class="shape">
        <circle cx="170" cy="256" r="5.5" fill="#d98e04" stroke="#9a6602" stroke-width="1.5"/>
        <path d="M176 260 L226 296 M226 296 L200 340 M226 296 L256 340" stroke="#d98e04" stroke-width="2.4" fill="none" stroke-dasharray="5 4"/>
        <path d="M214 288 l8 -3 l-5 9 l8 -3" stroke="#f2b53c" stroke-width="2" fill="none"/>
      </g>
      <circle class="hit" cx="212" cy="298" r="20" fill="transparent"/>
      ${this.labelLeft(20, 300, "Hệ dẫn truyền", [192, 298])}`,
      "Hệ dẫn truyền: SA → AV → bó His → Purkinje.");

    return `<svg class="atlas-svg" id="atlas-schematic" viewBox="0 0 460 620" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Sơ đồ tuần hoàn kép dạng vòng số tám">
      ${d}
      <g class="viewport">
        ${bodyBox}
        ${lungBox}
        ${capBeds}
        ${pulmonary}
        ${aorta}
        ${cava}
        ${heart}
        ${conduction}
      </g>
    </svg>`;
  },

  /* ---------- Gắn kết & tương tác ---------- */
  init() {
    this.stage = document.getElementById("map-stage");
    this.tooltip = document.getElementById("map-tooltip");
    if (!this.stage) return;
    this.renderView();
    this.renderStructList();
    this.renderDetail(null);
    this.bindControls();
    this.bindStage();
    this.applyTransform();
  },

  activeSvg() { return this.stage.querySelector("svg.atlas-svg"); },

  renderView() {
    const hint = '<div class="stage-hint">Kéo để di chuyển · lăn chuột để phóng to · Tab + Enter để chọn bằng bàn phím</div>';
    this.stage.innerHTML = (this.state.view === "body" ? this.bodySvg() : this.schematicSvg()) + hint +
      '<div class="map-tooltip" id="map-tooltip" role="status"></div>';
    this.tooltip = document.getElementById("map-tooltip");
    this.bindStructs();
    this.applyLayers();
    if (this.state.selected) this.markSelected(this.state.selected, false);
  },

  renderStructList() {
    const list = document.getElementById("struct-list");
    if (!list) return;
    list.innerHTML = MAP_STRUCTURES.map((s, i) => `
      <button type="button" data-struct="${s.id}" aria-pressed="false">
        <span class="sl-dot" style="background:${s.color}" aria-hidden="true"></span>
        ${App.esc(s.name)}
        <span class="sl-key" aria-hidden="true">${i + 1}</span>
      </button>`).join("");
    list.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.select(btn.dataset.struct, true);
        this.zoomToStruct(btn.dataset.struct);
      });
    });
    /* Phím số 1–8 chọn nhanh cấu trúc */
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, select, textarea") || e.altKey || e.ctrlKey || e.metaKey) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= MAP_STRUCTURES.length) {
        const id = MAP_STRUCTURES[n - 1].id;
        this.select(id, true);
        this.zoomToStruct(id);
      }
    });
  },

  bindStructs() {
    const svg = this.activeSvg();
    svg.querySelectorAll(".struct").forEach((g) => {
      const id = g.dataset.struct;
      g.addEventListener("pointerenter", (e) => {
        g.classList.add("is-hover");
        if (this.state.mode === "hover" && !this.state.dragging) this.showTooltip(id, e.clientX, e.clientY, false);
      });
      g.addEventListener("pointermove", (e) => {
        if (this.state.mode === "hover" && !this.state.dragging && this.state.selected !== id) this.moveTooltip(e.clientX, e.clientY);
      });
      g.addEventListener("pointerleave", () => {
        g.classList.remove("is-hover");
        if (this.state.selected !== id) this.hideTooltip();
      });
      g.addEventListener("click", (e) => {
        if (this.justDragged) return;
        e.stopPropagation();
        this.select(id, true);
      });
      g.addEventListener("focus", () => {
        const r = g.getBoundingClientRect();
        this.showTooltip(id, r.left + r.width / 2, r.top + r.height / 2, false);
      });
      g.addEventListener("blur", () => { if (this.state.selected !== id) this.hideTooltip(); });
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this.select(id, true);
        }
      });
    });
  },

  select(id, pin) {
    this.state.selected = id;
    this.markSelected(id, pin);
    this.renderDetail(id);
  },

  markSelected(id, pin) {
    this.activeSvg().querySelectorAll(".struct").forEach((g) => g.classList.toggle("is-selected", g.dataset.struct === id));
    document.querySelectorAll("#struct-list button").forEach((b) => {
      const on = b.dataset.struct === id;
      b.classList.toggle("is-selected", on);
      b.setAttribute("aria-pressed", String(on));
    });
    const g = this.activeSvg().querySelector(`.struct[data-struct="${id}"]`);
    if (g && pin) {
      const r = g.getBoundingClientRect();
      this.showTooltip(id, r.left + r.width / 2, r.top + Math.min(r.height / 2, 60), true);
    }
  },

  deselect() {
    this.state.selected = null;
    this.activeSvg().querySelectorAll(".struct.is-selected").forEach((g) => g.classList.remove("is-selected"));
    document.querySelectorAll("#struct-list button").forEach((b) => { b.classList.remove("is-selected"); b.setAttribute("aria-pressed", "false"); });
    this.hideTooltip();
    this.renderDetail(null);
  },

  renderDetail(id) {
    const box = document.getElementById("struct-detail");
    if (!box) return;
    if (!id) {
      box.innerHTML = `<h3 class="mt-0">Cấu trúc đang chọn</h3>
        <p class="muted small mb-0">Rê chuột lên bản đồ để xem chú thích nhanh; nhấn vào một cấu trúc (hoặc phím 1–8) để ghim thông tin và mở bài học.</p>`;
      return;
    }
    const s = MAP_STRUCTURES.find((x) => x.id === id);
    const lesson = LessonData.byId(s.lesson);
    box.innerHTML = `
      <h3 class="mt-0" style="display:flex;align-items:center;gap:9px">
        <span style="width:13px;height:13px;border-radius:4px;background:${s.color};flex:none" aria-hidden="true"></span>${App.esc(s.name)}
      </h3>
      <p class="small mb-1"><b>Vị trí:</b> ${App.esc(s.position)}</p>
      <p class="small"><b>Chức năng:</b> ${App.esc(s.func)}</p>
      <a class="btn btn-primary btn-sm" href="lesson.html?id=${s.lesson}">Mở bài học: ${App.esc(lesson ? lesson.name : s.name)} →</a>`;
  },

  /* ---------- Tooltip ---------- */
  showTooltip(id, clientX, clientY, pinned) {
    const s = MAP_STRUCTURES.find((x) => x.id === id);
    if (!s || !this.tooltip) return;
    this.tooltip.style.setProperty("--tt-color", s.color);
    this.tooltip.innerHTML = `
      <h4><span class="tt-dot" aria-hidden="true"></span>${App.esc(s.name)}</h4>
      <p><b>Vị trí:</b> ${App.esc(s.position)}</p>
      <p><b>Chức năng:</b> ${App.esc(s.func)}</p>
      <a class="tt-link" href="lesson.html?id=${s.lesson}">Mở bài học →</a>
      ${pinned ? '<div class="tt-pin-note">Đang ghim — nhấn ra khoảng trống để bỏ chọn.</div>' : ""}`;
    this.tooltip.classList.toggle("pinned", pinned);
    this.tooltip.classList.add("show");
    this.moveTooltip(clientX, clientY);
  },
  moveTooltip(clientX, clientY) {
    const rect = this.stage.getBoundingClientRect();
    const tw = this.tooltip.offsetWidth || 264;
    const th = this.tooltip.offsetHeight || 150;
    let x = clientX - rect.left + 16;
    let y = clientY - rect.top + 14;
    if (x + tw > rect.width - 8) x = clientX - rect.left - tw - 14;
    if (y + th > rect.height - 8) y = Math.max(8, rect.height - th - 8);
    this.tooltip.style.left = Math.max(8, x) + "px";
    this.tooltip.style.top = Math.max(8, y) + "px";
  },
  hideTooltip() {
    if (!this.tooltip) return;
    this.tooltip.classList.remove("show", "pinned");
  },

  /* ---------- Pan / zoom ---------- */
  baseScale() {
    const svg = this.activeSvg();
    const vb = this.VB[this.state.view];
    return Math.min(svg.clientWidth / vb.w, svg.clientHeight / vb.h);
  },
  applyTransform() {
    const vp = this.activeSvg().querySelector(".viewport");
    if (vp) vp.setAttribute("transform", `translate(${this.state.tx} ${this.state.ty}) scale(${this.state.scale})`);
    const slider = document.getElementById("ctrl-zoom");
    const out = document.getElementById("ctrl-zoom-val");
    const stepVal = document.getElementById("step-zoom-val");
    if (slider) slider.value = Math.round(this.state.scale * 100);
    if (out) out.textContent = Math.round(this.state.scale * 100) + "%";
    if (stepVal) stepVal.textContent = Math.round(this.state.scale * 100) + "%";
  },
  zoomAt(newScale, ux, uy) {
    const s = Math.min(3.2, Math.max(0.6, newScale));
    const k = s / this.state.scale;
    this.state.tx = ux - (ux - this.state.tx) * k;
    this.state.ty = uy - (uy - this.state.ty) * k;
    this.state.scale = s;
    this.applyTransform();
  },
  zoomCenter(newScale) {
    const vb = this.VB[this.state.view];
    this.zoomAt(newScale, vb.w / 2, vb.h / 2);
  },
  zoomToStruct(id) {
    const g = this.activeSvg().querySelector(`.struct[data-struct="${id}"]`);
    if (!g) return;
    const bb = g.getBBox();
    const vb = this.VB[this.state.view];
    const scale = Math.min(2.4, Math.max(1.1, 0.55 * Math.min(vb.w / Math.max(bb.width, 40), vb.h / Math.max(bb.height, 40))));
    this.state.scale = scale;
    this.state.tx = vb.w / 2 - (bb.x + bb.width / 2) * scale;
    this.state.ty = vb.h / 2 - (bb.y + bb.height / 2) * scale;
    this.applyTransform();
  },
  resetView() {
    this.state.scale = 1; this.state.tx = 0; this.state.ty = 0;
    this.applyTransform();
  },

  bindStage() {
    const stage = this.stage;
    /* Kéo để di chuyển */
    let start = null;
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".map-tooltip")) return;
      start = { x: e.clientX, y: e.clientY, tx: this.state.tx, ty: this.state.ty, moved: false };
      this.justDragged = false;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.abs(dx) + Math.abs(dy) > 5) { start.moved = true; this.state.dragging = true; this.hideTooltip(); }
      if (start.moved) {
        const b = this.baseScale();
        this.state.tx = start.tx + dx / b;
        this.state.ty = start.ty + dy / b;
        this.applyTransform();
      }
    });
    const endDrag = () => {
      if (start && start.moved) this.justDragged = true;
      this.state.dragging = false;
      start = null;
      setTimeout(() => { this.justDragged = false; }, 50);
    };
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    /* Nhấn khoảng trống → bỏ chọn */
    stage.addEventListener("click", (e) => {
      if (this.justDragged) return;
      if (!e.target.closest(".struct") && !e.target.closest(".map-tooltip")) this.deselect();
    });
    /* Lăn chuột để phóng to tại vị trí con trỏ */
    stage.addEventListener("wheel", (e) => {
      e.preventDefault();
      const svg = this.activeSvg();
      const rect = svg.getBoundingClientRect();
      const vb = this.VB[this.state.view];
      const b = this.baseScale();
      const ox = (svg.clientWidth - vb.w * b) / 2;
      const oy = (svg.clientHeight - vb.h * b) / 2;
      const ux = (e.clientX - rect.left - ox) / b;
      const uy = (e.clientY - rect.top - oy) / b;
      this.zoomAt(this.state.scale * (e.deltaY < 0 ? 1.14 : 0.88), ux, uy);
    }, { passive: false });
  },

  /* ---------- Bảng điều khiển ---------- */
  applyLayers() {
    const svg = this.activeSvg();
    [["layer-artery", "dong-mach"], ["layer-vein", "tinh-mach"], ["layer-cap", "mao-mach"]].forEach(([ctrl, id]) => {
      const input = document.getElementById(ctrl);
      const g = svg.querySelector(`.struct[data-struct="${id}"]`);
      if (input && g) g.classList.toggle("layer-hidden", !input.checked);
    });
    svg.classList.toggle("labels-hidden", !document.getElementById("ctrl-labels").checked);
    svg.classList.toggle("flow-off", !document.getElementById("ctrl-flow").checked);
    const speed = parseFloat(document.getElementById("ctrl-speed").value);
    svg.style.setProperty("--flow-speed", (3.4 - speed) + "s");
    document.getElementById("ctrl-speed-val").textContent = speed.toFixed(1) + "×";
  },

  bindControls() {
    const $ = (id) => document.getElementById(id);

    /* Tabs khung nhìn */
    document.querySelectorAll("#view-tabs button").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#view-tabs button").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        this.state.view = btn.dataset.view;
        this.resetView();
        this.renderView();
        this.applyTransform();
      });
    });

    $("ctrl-zoom").addEventListener("input", (e) => this.zoomCenter(parseInt(e.target.value, 10) / 100));
    $("zoom-in").addEventListener("click", () => this.zoomCenter(this.state.scale * 1.2));
    $("zoom-out").addEventListener("click", () => this.zoomCenter(this.state.scale / 1.2));
    $("ctrl-labels").addEventListener("change", () => this.applyLayers());
    $("ctrl-flow").addEventListener("change", () => this.applyLayers());
    $("ctrl-speed").addEventListener("input", () => this.applyLayers());
    ["layer-artery", "layer-vein", "layer-cap"].forEach((id) => $(id).addEventListener("change", () => this.applyLayers()));
    $("ctrl-mode").addEventListener("change", (e) => { this.state.mode = e.target.value; });
    $("ctrl-reset").addEventListener("click", () => { this.resetView(); this.deselect(); App.toast("Đã đặt lại khung nhìn."); });

    $("ctrl-random").addEventListener("click", () => {
      const pick = MAP_STRUCTURES[Math.floor(Math.random() * MAP_STRUCTURES.length)];
      this.select(pick.id, true);
      this.zoomToStruct(pick.id);
      App.toast("Khám phá: " + pick.name);
    });

    $("ctrl-download").addEventListener("click", () => this.downloadSvg());
    window.addEventListener("resize", () => this.applyTransform());
  },

  downloadSvg() {
    const svg = this.activeSvg().cloneNode(true);
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
    style.textContent = `
      .struct-label{font-family:'Segoe UI',system-ui,sans-serif;font-size:12.5px;font-weight:700;fill:#3d5166}
      .struct-label-bg{fill:rgba(255,253,248,.92);stroke:#cfc4ae;stroke-width:.8}
      .leader{stroke:#6b7d90;stroke-width:1;stroke-dasharray:3 3;fill:none}
      .hit,.focus-ring{display:none}
      .flow-line{stroke-dasharray:7 9}
      .struct.is-selected .shape{filter:drop-shadow(0 0 8px rgba(200,50,60,.9))}`;
    svg.insertBefore(style, svg.firstChild);
    const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = this.state.view === "body" ? "anatomar-co-the.svg" : "anatomar-so-do-tuan-hoan.svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    App.toast("Đã tải SVG ở trạng thái hiện tại.");
  },
};

document.addEventListener("DOMContentLoaded", () => AtlasMap.init());