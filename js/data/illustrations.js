/* ============================================================
   MINH HỌA SVG CHO BÀI HỌC
   Mỗi hàm trả về một chuỗi SVG (viewBox 480×340) tự vẽ, không
   dùng ảnh ngoài. Quy ước màu: đỏ = máu giàu oxy, xanh = máu
   nghèo oxy, tím = mao mạch, hổ phách = tín hiệu điện.
   ============================================================ */

const Illustrations = {
  /* Mũi tên dùng chung, id riêng theo từng hình để tránh trùng */
  defs(id, colors) {
    return `<defs>${colors.map((c) =>
      `<marker id="${id}-${c.name}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
         <path d="M0 0 L10 5 L0 10 z" fill="${c.fill}"/>
       </marker>`).join("")}</defs>`;
  },

  overview() {
    const d = this.defs("ov", [{ name: "r", fill: "#c8323c" }, { name: "b", fill: "#2b5fc7" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Sơ đồ hai vòng tuần hoàn nối tiếp qua tim">
      ${d}
      <rect x="185" y="18" width="110" height="52" rx="12" fill="#e4f2fa" stroke="#1b7fbf" stroke-width="2"/>
      <text x="240" y="40" text-anchor="middle" font-size="14" font-weight="700" fill="#135f8f">PHỔI</text>
      <text x="240" y="58" text-anchor="middle" font-size="11" fill="#135f8f">nạp O₂ · thải CO₂</text>
      <rect x="150" y="130" width="180" height="86" rx="14" fill="#fff" stroke="#16283c" stroke-width="2"/>
      <line x1="240" y1="130" x2="240" y2="216" stroke="#16283c" stroke-width="2"/>
      <rect x="152" y="132" width="86" height="40" rx="8" fill="#e8eefb"/>
      <rect x="152" y="174" width="86" height="40" rx="8" fill="#dbe6f8"/>
      <rect x="242" y="132" width="86" height="40" rx="8" fill="#f8dfe0"/>
      <rect x="242" y="174" width="86" height="40" rx="8" fill="#fbe9ea"/>
      <text x="195" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1b3e85">Nhĩ phải</text>
      <text x="195" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1b3e85">Thất phải</text>
      <text x="285" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8e1f2c">Nhĩ trái</text>
      <text x="285" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8e1f2c">Thất trái</text>
      <text x="240" y="232" text-anchor="middle" font-size="11" fill="#6b7d90">TIM (nhìn từ trước: phải của tim ở bên trái hình)</text>
      <rect x="170" y="272" width="140" height="46" rx="12" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="240" y="292" text-anchor="middle" font-size="13" font-weight="700" fill="#5e2d75">CƠ THỂ</text>
      <text x="240" y="308" text-anchor="middle" font-size="10.5" fill="#5e2d75">não · cơ · tạng · chi</text>
      <path d="M180 130 C150 100 160 60 185 48" fill="none" stroke="#2b5fc7" stroke-width="5" marker-end="url(#ov-b)"/>
      <text x="92" y="86" font-size="11" font-weight="700" fill="#1b3e85">ĐM phổi</text>
      <text x="92" y="100" font-size="10" fill="#1b3e85">(nghèo O₂)</text>
      <path d="M295 48 C330 60 330 100 300 130" fill="none" stroke="#c8323c" stroke-width="5" marker-end="url(#ov-r)"/>
      <text x="345" y="86" font-size="11" font-weight="700" fill="#8e1f2c">TM phổi</text>
      <text x="345" y="100" font-size="10" fill="#8e1f2c">(giàu O₂)</text>
      <path d="M300 216 C340 240 330 268 312 282" fill="none" stroke="#c8323c" stroke-width="5" marker-end="url(#ov-r)"/>
      <text x="348" y="248" font-size="11" font-weight="700" fill="#8e1f2c">ĐM chủ</text>
      <path d="M168 282 C150 268 140 240 178 216" fill="none" stroke="#2b5fc7" stroke-width="5" marker-end="url(#ov-b)"/>
      <text x="66" y="248" font-size="11" font-weight="700" fill="#1b3e85">TM chủ</text>
      <text x="20" y="160" font-size="11.5" font-weight="700" fill="#135f8f">VÒNG PHỔI</text>
      <text x="20" y="175" font-size="10" fill="#135f8f">(tiểu tuần hoàn)</text>
      <text x="382" y="160" font-size="11.5" font-weight="700" fill="#5e2d75">VÒNG HỆ THỐNG</text>
      <text x="382" y="175" font-size="10" fill="#5e2d75">(đại tuần hoàn)</text>
    </svg>`;
  },

  heart() {
    const d = this.defs("ht", [{ name: "r", fill: "#c8323c" }, { name: "b", fill: "#2b5fc7" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Sơ đồ cắt trước bốn buồng tim và các van">
      ${d}
      <path d="M150 30 L150 92" stroke="#2b5fc7" stroke-width="16" fill="none"/>
      <text x="60" y="40" font-size="11" font-weight="700" fill="#1b3e85">TM chủ trên</text>
      <path d="M150 60 L150 88" stroke="#2b5fc7" stroke-width="4" marker-end="url(#ht-b)"/>
      <path d="M330 92 C330 40 350 26 400 26 C440 26 452 50 452 78" fill="none" stroke="#c8323c" stroke-width="15"/>
      <text x="368" y="16" font-size="11" font-weight="700" fill="#8e1f2c">Động mạch chủ</text>
      <path d="M205 178 C205 120 215 96 250 84 C285 72 300 60 300 40" fill="none" stroke="#2b5fc7" stroke-width="12"/>
      <text x="188" y="70" font-size="11" font-weight="700" fill="#1b3e85">ĐM phổi</text>
      <path d="M420 120 L365 120" stroke="#c8323c" stroke-width="10"/>
      <path d="M414 120 L372 120" stroke="#c8323c" stroke-width="3.5" marker-end="url(#ht-r)"/>
      <text x="392" y="106" font-size="11" font-weight="700" fill="#8e1f2c">TM phổi</text>
      <rect x="112" y="94" width="112" height="82" rx="16" fill="#dbe6f8" stroke="#2b5fc7" stroke-width="2.5"/>
      <rect x="256" y="94" width="112" height="82" rx="16" fill="#f8dfe0" stroke="#c8323c" stroke-width="2.5"/>
      <path d="M104 196 L232 196 L226 300 Q168 322 110 300 Z" fill="#e8eefb" stroke="#2b5fc7" stroke-width="3"/>
      <path d="M248 196 L376 196 L370 300 Q312 330 254 300 Z" fill="#fbe9ea" stroke="#c8323c" stroke-width="6"/>
      <line x1="240" y1="94" x2="240" y2="310" stroke="#16283c" stroke-width="3" stroke-dasharray="6 4"/>
      <text x="240" y="330" text-anchor="middle" font-size="10.5" fill="#6b7d90">Vách liên nhĩ + liên thất</text>
      <ellipse cx="168" cy="186" rx="26" ry="7" fill="#fff" stroke="#1b3e85" stroke-width="2"/>
      <text x="52" y="190" font-size="10.5" font-weight="700" fill="#1b3e85">Van ba lá</text>
      <ellipse cx="312" cy="186" rx="26" ry="7" fill="#fff" stroke="#8e1f2c" stroke-width="2"/>
      <text x="384" y="190" font-size="10.5" font-weight="700" fill="#8e1f2c">Van hai lá</text>
      <text x="168" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#1b3e85">Tâm nhĩ phải</text>
      <text x="312" y="130" text-anchor="middle" font-size="13" font-weight="700" fill="#8e1f2c">Tâm nhĩ trái</text>
      <text x="168" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#1b3e85">Tâm thất phải</text>
      <text x="312" y="252" text-anchor="middle" font-size="13" font-weight="700" fill="#8e1f2c">Tâm thất trái</text>
      <text x="312" y="270" text-anchor="middle" font-size="10" fill="#8e1f2c">(thành dày nhất)</text>
      <path d="M168 150 L168 172" stroke="#2b5fc7" stroke-width="3.5" marker-end="url(#ht-b)"/>
      <path d="M312 150 L312 172" stroke="#c8323c" stroke-width="3.5" marker-end="url(#ht-r)"/>
      <path d="M190 230 C196 214 200 200 204 186" stroke="#2b5fc7" stroke-width="3.5" fill="none" marker-end="url(#ht-b)"/>
      <path d="M336 230 C334 214 332 150 331 100" stroke="#c8323c" stroke-width="3.5" fill="none" marker-end="url(#ht-r)"/>
      <text x="16" y="240" font-size="10" fill="#1b3e85">máu nghèo O₂</text>
      <text x="396" y="240" font-size="10" fill="#8e1f2c">máu giàu O₂</text>
      <text x="240" y="24" text-anchor="middle" font-size="10.5" fill="#6b7d90">Van ĐM phổi &amp; van ĐM chủ nằm ở gốc hai động mạch (mũi tên hướng lên)</text>
    </svg>`;
  },

  artery() {
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Cấu tạo ba lớp áo của thành động mạch">
      <circle cx="160" cy="160" r="120" fill="#f6e7d8" stroke="#cfc4ae" stroke-width="2"/>
      <circle cx="160" cy="160" r="94" fill="#e8a7ab" stroke="#c8323c" stroke-width="2"/>
      <circle cx="160" cy="160" r="56" fill="#fdf1f1" stroke="#a92832" stroke-width="2"/>
      <circle cx="160" cy="160" r="46" fill="#c8323c"/>
      <ellipse cx="146" cy="150" rx="12" ry="8" fill="#e8737c"/>
      <ellipse cx="176" cy="172" rx="12" ry="8" fill="#e8737c"/>
      <text x="160" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Lòng mạch</text>
      <line x1="200" y1="118" x2="300" y2="70" stroke="#6b7d90" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="304" y="66" font-size="12" font-weight="700" fill="#3d5166">Áo ngoài</text>
      <text x="304" y="82" font-size="10.5" fill="#6b7d90">mô liên kết neo mạch</text>
      <line x1="228" y1="150" x2="300" y2="130" stroke="#6b7d90" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="304" y="126" font-size="12" font-weight="700" fill="#8e1f2c">Áo giữa — dày nhất</text>
      <text x="304" y="142" font-size="10.5" fill="#6b7d90">cơ trơn + sợi đàn hồi</text>
      <line x1="204" y1="184" x2="300" y2="196" stroke="#6b7d90" stroke-width="1" stroke-dasharray="3 3"/>
      <text x="304" y="192" font-size="12" font-weight="700" fill="#a92832">Áo trong</text>
      <text x="304" y="208" font-size="10.5" fill="#6b7d90">nội mô trơn láng</text>
      <path d="M40 300 C120 288 200 312 280 300 C360 288 420 306 452 298" fill="none" stroke="#c8323c" stroke-width="5"/>
      <path d="M40 322 C120 310 200 334 280 322 C360 310 420 328 452 320" fill="none" stroke="#c8323c" stroke-width="5"/>
      <text x="240" y="284" text-anchor="middle" font-size="11" font-weight="700" fill="#8e1f2c">Thành mạch giãn–co theo từng nhịp → mạch đập</text>
      <text x="160" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#3d5166">Cắt ngang động mạch</text>
    </svg>`;
  },

  vein() {
    const d = this.defs("vn", [{ name: "b", fill: "#2b5fc7" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Tĩnh mạch với van một chiều và bơm cơ">
      ${d}
      <rect x="120" y="40" width="150" height="260" rx="20" fill="#e8eefb" stroke="#2b5fc7" stroke-width="3"/>
      <rect x="140" y="40" width="110" height="260" fill="#dbe6f8"/>
      <path d="M140 150 Q175 178 195 150" fill="#fff" stroke="#1b3e85" stroke-width="3"/>
      <path d="M250 150 Q215 178 195 150" fill="#fff" stroke="#1b3e85" stroke-width="3"/>
      <path d="M140 240 Q175 268 195 240" fill="#fff" stroke="#1b3e85" stroke-width="3"/>
      <path d="M250 240 Q215 268 195 240" fill="#fff" stroke="#1b3e85" stroke-width="3"/>
      <path d="M195 285 L195 60" stroke="#2b5fc7" stroke-width="4" marker-end="url(#vn-b)"/>
      <path d="M170 210 L170 185" stroke="#2b5fc7" stroke-width="3" marker-end="url(#vn-b)"/>
      <path d="M220 120 L220 95" stroke="#2b5fc7" stroke-width="3" marker-end="url(#vn-b)"/>
      <text x="195" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1b3e85">↑ Về tim</text>
      <text x="292" y="152" font-size="11.5" font-weight="700" fill="#1b3e85">Van một chiều (mở)</text>
      <text x="292" y="168" font-size="10.5" fill="#6b7d90">chỉ cho máu đi lên,</text>
      <text x="292" y="182" font-size="10.5" fill="#6b7d90">khép lại nếu máu tụt xuống</text>
      <path d="M60 180 Q100 200 118 200" fill="none" stroke="#d98e04" stroke-width="10" stroke-linecap="round"/>
      <path d="M60 260 Q100 240 118 240" fill="none" stroke="#d98e04" stroke-width="10" stroke-linecap="round"/>
      <text x="18" y="160" font-size="11.5" font-weight="700" fill="#9a6602">Cơ co ép</text>
      <text x="18" y="176" font-size="10.5" fill="#9a6602">(bơm cơ)</text>
      <path d="M96 214 L116 218" stroke="#d98e04" stroke-width="3" marker-end="url(#vn-b)"/>
      <text x="195" y="326" text-anchor="middle" font-size="11" fill="#6b7d90">Thành mỏng · lòng rộng · áp lực thấp · nhiều van ở chi dưới</text>
    </svg>`;
  },

  capillary() {
    const d = this.defs("cp", [{ name: "r", fill: "#c8323c" }, { name: "b", fill: "#2b5fc7" }, { name: "p", fill: "#8e44ad" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Giường mao mạch trao đổi khí và chất với tế bào mô">
      ${d}
      <path d="M30 60 C120 60 150 90 240 90 C330 90 360 60 450 60" fill="none" stroke="#c8323c" stroke-width="14"/>
      <path d="M30 130 C120 130 150 100 240 100 C330 100 360 130 450 130" fill="none" stroke="#8e44ad" stroke-width="10"/>
      <path d="M30 60 L30 130" stroke="#c8323c" stroke-width="14"/>
      <path d="M450 60 L450 130" stroke="#2b5fc7" stroke-width="14"/>
      <path d="M30 130 C120 130 150 160 240 160 C330 160 360 130 450 130" fill="none" stroke="#2b5fc7" stroke-width="14" opacity="0.9"/>
      <text x="30" y="36" font-size="11.5" font-weight="700" fill="#8e1f2c">Tiểu động mạch</text>
      <text x="356" y="36" font-size="11.5" font-weight="700" fill="#1b3e85">Tiểu tĩnh mạch</text>
      <text x="240" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#5e2d75">Mao mạch — thành 1 lớp tế bào</text>
      <ellipse cx="120" cy="96" rx="13" ry="9" fill="#e8737c" stroke="#a92832"/>
      <ellipse cx="200" cy="95" rx="13" ry="9" fill="#e8737c" stroke="#a92832"/>
      <ellipse cx="280" cy="95" rx="13" ry="9" fill="#b98bb0" stroke="#6d3386"/>
      <ellipse cx="360" cy="97" rx="13" ry="9" fill="#8fa8d8" stroke="#1b3e85"/>
      <text x="240" y="122" text-anchor="middle" font-size="10" fill="#6b7d90">hồng cầu đi hàng một, đổi dần từ đỏ tươi → đỏ thẫm</text>
      <circle cx="130" cy="230" r="34" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <circle cx="240" cy="245" r="34" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <circle cx="350" cy="230" r="34" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="130" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5e2d75">Tế bào</text>
      <text x="240" y="249" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5e2d75">Tế bào</text>
      <text x="350" y="234" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5e2d75">Tế bào</text>
      <path d="M170 140 L150 196" stroke="#c8323c" stroke-width="3" marker-end="url(#cp-r)"/>
      <text x="176" y="176" font-size="11" font-weight="700" fill="#8e1f2c">O₂ + dưỡng chất</text>
      <path d="M300 200 L320 142" stroke="#2b5fc7" stroke-width="3" marker-end="url(#cp-b)"/>
      <text x="326" y="180" font-size="11" font-weight="700" fill="#1b3e85">CO₂ + chất thải</text>
      <text x="240" y="316" text-anchor="middle" font-size="11" fill="#6b7d90">Khuếch tán qua thành mỏng theo chênh lệch nồng độ · dòng chảy chậm ~0,3–1 mm/s</text>
    </svg>`;
  },

  blood() {
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Ống máu ly tâm tách ba tầng và các thành phần của máu">
      <rect x="60" y="30" width="90" height="270" rx="16" fill="#fff" stroke="#3d5166" stroke-width="2.5"/>
      <rect x="63" y="46" width="84" height="140" fill="#f5e3a8"/>
      <rect x="63" y="186" width="84" height="10" fill="#eef0e9"/>
      <rect x="63" y="196" width="84" height="101" rx="10" fill="#b02731"/>
      <line x1="150" y1="110" x2="200" y2="80" stroke="#6b7d90" stroke-dasharray="3 3"/>
      <text x="204" y="76" font-size="12.5" font-weight="700" fill="#9a6602">Huyết tương ~55%</text>
      <text x="204" y="92" font-size="10.5" fill="#6b7d90">nước, protein, muối, dưỡng chất</text>
      <line x1="150" y1="191" x2="200" y2="160" stroke="#6b7d90" stroke-dasharray="3 3"/>
      <text x="204" y="156" font-size="12.5" font-weight="700" fill="#3d5166">Bạch cầu + tiểu cầu &lt;1%</text>
      <text x="204" y="172" font-size="10.5" fill="#6b7d90">lớp mỏng trắng ("buffy coat")</text>
      <line x1="150" y1="250" x2="200" y2="240" stroke="#6b7d90" stroke-dasharray="3 3"/>
      <text x="204" y="236" font-size="12.5" font-weight="700" fill="#8e1f2c">Hồng cầu ~45%</text>
      <text x="204" y="252" font-size="10.5" fill="#6b7d90">hemoglobin chở O₂ · sống ~120 ngày</text>
      <text x="105" y="322" text-anchor="middle" font-size="11" fill="#6b7d90">Ống máu sau ly tâm</text>
      <g transform="translate(230,270)">
        <ellipse cx="30" cy="26" rx="24" ry="16" fill="#c8323c"/><ellipse cx="30" cy="26" rx="11" ry="7" fill="#e8737c"/>
        <text x="30" y="62" text-anchor="middle" font-size="10" fill="#3d5166">Hồng cầu</text>
        <circle cx="100" cy="26" r="17" fill="#eef0e9" stroke="#3d5166" stroke-width="2"/><circle cx="97" cy="24" r="7" fill="#8e44ad"/>
        <text x="100" y="62" text-anchor="middle" font-size="10" fill="#3d5166">Bạch cầu</text>
        <path d="M158 18 l10 6 l-4 10 l-12 2 l-6 -9 z" fill="#d98e04"/>
        <path d="M176 30 l8 4 l-3 8 l-9 2 l-5 -7 z" fill="#e8b45a"/>
        <text x="168" y="62" text-anchor="middle" font-size="10" fill="#3d5166">Tiểu cầu</text>
      </g>
    </svg>`;
  },

  pulmonary() {
    const d = this.defs("pu", [{ name: "r", fill: "#c8323c" }, { name: "b", fill: "#2b5fc7" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Phế nang và mao mạch phổi trao đổi khí">
      ${d}
      <circle cx="240" cy="150" r="92" fill="#e4f2fa" stroke="#1b7fbf" stroke-width="3"/>
      <text x="240" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#135f8f">PHẾ NANG</text>
      <text x="240" y="140" text-anchor="middle" font-size="11" fill="#135f8f">khí hít vào: giàu O₂</text>
      <path d="M240 58 C150 40 90 80 84 150 C80 220 150 262 240 244" fill="none" stroke="#2b5fc7" stroke-width="12"/>
      <path d="M240 244 C330 262 400 220 396 150 C392 80 330 40 240 58" fill="none" stroke="#c8323c" stroke-width="12"/>
      <ellipse cx="100" cy="120" rx="12" ry="8" fill="#8fa8d8" stroke="#1b3e85" transform="rotate(-40 100 120)"/>
      <ellipse cx="94" cy="180" rx="12" ry="8" fill="#a98fc0" stroke="#6d3386" transform="rotate(30 94 180)"/>
      <ellipse cx="386" cy="120" rx="12" ry="8" fill="#e8737c" stroke="#a92832" transform="rotate(40 386 120)"/>
      <ellipse cx="380" cy="185" rx="12" ry="8" fill="#e8737c" stroke="#a92832" transform="rotate(-25 380 185)"/>
      <path d="M150 210 L196 176" stroke="#2b5fc7" stroke-width="3.5" marker-end="url(#pu-b)"/>
      <text x="96" y="236" font-size="12" font-weight="700" fill="#1b3e85">CO₂ ra khí thở</text>
      <path d="M286 176 L330 210" stroke="#c8323c" stroke-width="3.5" marker-end="url(#pu-r)"/>
      <text x="300" y="236" font-size="12" font-weight="700" fill="#8e1f2c">O₂ vào máu</text>
      <text x="70" y="40" font-size="11.5" font-weight="700" fill="#1b3e85">← từ ĐM phổi (nghèo O₂)</text>
      <text x="290" y="40" font-size="11.5" font-weight="700" fill="#8e1f2c">về TM phổi (giàu O₂) →</text>
      <text x="240" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5e2d75">Hàng rào phế nang–mao mạch dày &lt;1 µm</text>
      <text x="240" y="312" text-anchor="middle" font-size="10.5" fill="#6b7d90">~300–500 triệu phế nang · tổng diện tích trao đổi ~70 m²</text>
    </svg>`;
  },

  systemic() {
    const d = this.defs("sy", [{ name: "r", fill: "#c8323c" }, { name: "b", fill: "#2b5fc7" }, { name: "p", fill: "#8e44ad" }]);
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Vòng đại tuần hoàn với các nhánh chính của động mạch chủ">
      ${d}
      <rect x="180" y="130" width="120" height="80" rx="14" fill="#fbe9ea" stroke="#c8323c" stroke-width="3"/>
      <text x="240" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="#8e1f2c">TIM TRÁI</text>
      <text x="240" y="182" text-anchor="middle" font-size="10" fill="#8e1f2c">~120/80 mmHg</text>
      <path d="M240 130 L240 60" stroke="#c8323c" stroke-width="8" marker-end="url(#sy-r)"/>
      <rect x="196" y="22" width="88" height="34" rx="10" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="240" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5e2d75">NÃO</text>
      <text x="252" y="92" font-size="10.5" font-weight="700" fill="#8e1f2c">ĐM cảnh</text>
      <path d="M180 150 L90 120" stroke="#c8323c" stroke-width="7" marker-end="url(#sy-r)"/>
      <rect x="24" y="98" width="66" height="32" rx="10" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="57" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#5e2d75">TAY</text>
      <path d="M300 150 L390 120" stroke="#c8323c" stroke-width="7" marker-end="url(#sy-r)"/>
      <rect x="390" y="98" width="70" height="32" rx="10" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="425" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="#5e2d75">TẠNG</text>
      <text x="316" y="112" font-size="10" fill="#8e1f2c">thận, ruột…</text>
      <path d="M240 210 L240 268" stroke="#c8323c" stroke-width="8" marker-end="url(#sy-r)"/>
      <rect x="196" y="270" width="88" height="34" rx="10" fill="#f3e9f8" stroke="#8e44ad" stroke-width="2"/>
      <text x="240" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5e2d75">CHÂN</text>
      <text x="250" y="248" font-size="10.5" font-weight="700" fill="#8e1f2c">ĐM chủ bụng → chậu → đùi</text>
      <path d="M60 130 C40 200 120 250 180 200" fill="none" stroke="#2b5fc7" stroke-width="6" marker-end="url(#sy-b)"/>
      <path d="M424 130 C450 210 360 260 300 205" fill="none" stroke="#2b5fc7" stroke-width="6" marker-end="url(#sy-b)"/>
      <path d="M226 304 C160 320 120 280 150 216" fill="none" stroke="#2b5fc7" stroke-width="6" marker-end="url(#sy-b)"/>
      <text x="34" y="216" font-size="10.5" font-weight="700" fill="#1b3e85">TM chủ</text>
      <text x="34" y="230" font-size="10" fill="#1b3e85">về nhĩ phải</text>
      <rect x="330" y="230" width="120" height="52" rx="10" fill="#fdf3dd" stroke="#d98e04" stroke-width="2"/>
      <text x="390" y="250" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a6602">Ngoại lệ: ruột → GAN</text>
      <text x="390" y="266" text-anchor="middle" font-size="9.5" fill="#9a6602">qua TM cửa gan rồi mới về tim</text>
      <text x="240" y="330" text-anchor="middle" font-size="10.5" fill="#6b7d90">Đỏ: máu giàu O₂ đi nuôi mô · Xanh: máu nghèo O₂ thu về tim phải</text>
    </svg>`;
  },

  conduction() {
    return `<svg viewBox="0 0 480 340" role="img" aria-label="Hệ dẫn truyền tim và điện tâm đồ tương ứng">
      <path d="M150 40 C90 40 60 90 66 150 C72 220 140 260 210 268 C280 260 348 220 354 150 C360 90 330 40 270 40 C245 40 225 55 210 75 C195 55 175 40 150 40 Z" fill="#fdf1f1" stroke="#c8323c" stroke-width="2.5"/>
      <line x1="210" y1="80" x2="210" y2="262" stroke="#c8323c" stroke-width="1.5" stroke-dasharray="5 4"/>
      <circle cx="130" cy="86" r="11" fill="#d98e04" stroke="#9a6602" stroke-width="2"/>
      <text x="24" y="66" font-size="11.5" font-weight="700" fill="#9a6602">Nút SA</text>
      <text x="24" y="80" font-size="9.5" fill="#9a6602">(khởi nhịp)</text>
      <line x1="66" y1="82" x2="118" y2="86" stroke="#9a6602" stroke-dasharray="3 3"/>
      <circle cx="196" cy="150" r="9" fill="#d98e04" stroke="#9a6602" stroke-width="2"/>
      <text x="250" y="140" font-size="11.5" font-weight="700" fill="#9a6602">Nút AV</text>
      <text x="250" y="154" font-size="9.5" fill="#9a6602">(trễ ~0,1 s)</text>
      <path d="M140 94 C160 110 180 130 192 142" fill="none" stroke="#d98e04" stroke-width="3" stroke-dasharray="6 5"/>
      <path d="M204 156 L210 180" stroke="#d98e04" stroke-width="5"/>
      <text x="250" y="180" font-size="11.5" font-weight="700" fill="#9a6602">Bó His</text>
      <path d="M210 180 C190 210 160 230 130 244" fill="none" stroke="#d98e04" stroke-width="4"/>
      <path d="M210 180 C230 210 260 230 290 244" fill="none" stroke="#d98e04" stroke-width="4"/>
      <path d="M130 244 l-16 8 M130 244 l-6 16 M130 244 l-22 -2" stroke="#d98e04" stroke-width="2.5"/>
      <path d="M290 244 l16 8 M290 244 l6 16 M290 244 l22 -2" stroke="#d98e04" stroke-width="2.5"/>
      <text x="60" y="286" font-size="11" font-weight="700" fill="#9a6602">Sợi Purkinje</text>
      <text x="250" y="286" font-size="10" fill="#9a6602">lan khắp cơ thất → 2 thất co</text>
      <g transform="translate(370,60)">
        <rect x="-10" y="-16" width="110" height="220" rx="10" fill="#fff" stroke="#cfc4ae"/>
        <text x="45" y="4" text-anchor="middle" font-size="11" font-weight="700" fill="#3d5166">ECG</text>
        <path d="M0 120 L14 120 Q20 104 26 120 L38 120 L42 128 L48 60 L54 138 L58 120 L72 120 Q80 96 88 120 L100 120" fill="none" stroke="#0e8a7b" stroke-width="2.5"/>
        <text x="20" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#0a6e62">P</text>
        <text x="48" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#0a6e62">QRS</text>
        <text x="80" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#0a6e62">T</text>
        <text x="45" y="172" text-anchor="middle" font-size="9" fill="#6b7d90">P: nhĩ khử cực</text>
        <text x="45" y="185" text-anchor="middle" font-size="9" fill="#6b7d90">QRS: thất khử cực</text>
        <text x="45" y="198" text-anchor="middle" font-size="9" fill="#6b7d90">T: thất tái cực</text>
      </g>
      <text x="210" y="326" text-anchor="middle" font-size="10.5" fill="#6b7d90">Trình tự: SA → nhĩ co → AV (trễ) → His → Purkinje → thất co</text>
    </svg>`;
  },

  render(key) {
    return this[key] ? this[key]() : "";
  },
};