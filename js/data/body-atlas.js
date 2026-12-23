/* Sơ đồ nhìn từ trước. Tọa độ minh họa, dùng chung khung cơ thể 420 × 660. */
window.BODY_ATLAS = (function () {
  const ellipse = (x,y,rx,ry,a=0) => `<ellipse class="atlas-tissue" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`;
  const shape = d => `<path class="atlas-tissue" d="${d}"/>`;
  const line = (d,w=4) => `<path class="atlas-line" d="${d}" stroke-width="${w}"/>`;
  const mirror = s => s + `<g transform="translate(420 0) scale(-1 1)">${s}</g>`;
  const organ = (id,name,lesson,pos,fn,art) => ({id,name,lesson,pos,fn,art});
  const system = (id,name,color,organs) => ({id,name,color,organs});
  const variant = (organ, sex) => ({...organ, sex});
  const lung = shape("M193 166 Q173 156 158 188 Q146 216 153 252 Q164 267 192 250 L198 206Z");
  const kidney = shape("M170 274 Q152 270 151 291 Q149 313 167 318 Q181 316 178 301 Q168 296 178 287 Q181 279 170 274Z");
  const humerus = line("M148 159 Q135 179 130 211 L117 258",9);
  const thigh = line("M184 367 Q178 398 179 450 L181 505",11);
  const armMuscle = shape("M147 157 Q132 162 125 188 L115 239 Q120 252 130 242 L145 199 Q157 175 147 157Z");
  const legMuscle = shape("M181 365 Q162 378 160 420 L166 482 Q171 499 182 491 Q195 468 195 414 L193 374Z");
  return [
    system("circulation","Hệ tuần hoàn","#ef5467",[
      organ("heart","Tim","tim","Trung thất, lệch trái sau xương ức.","Bơm máu qua vòng tuần hoàn phổi và vòng tuần hoàn hệ thống.",shape("M214 211 Q224 198 237 207 Q253 216 246 232 Q240 248 220 261 Q207 250 200 232 Q195 215 207 211Z")),
      organ("right-atrium","Tâm nhĩ phải","tim","Buồng trên bên phải của tim.","Nhận máu từ tĩnh mạch chủ và xoang vành.",ellipse(207,218,7,8)),
      organ("right-ventricle","Tâm thất phải","tim","Buồng dưới bên phải của tim.","Bơm máu vào động mạch phổi.",ellipse(213,236,8,11,-25)),
      organ("left-atrium","Tâm nhĩ trái","tim","Buồng trên bên trái, thiên về phía sau.","Nhận máu từ các tĩnh mạch phổi.",ellipse(234,215,7,7)),
      organ("left-ventricle","Tâm thất trái","tim","Buồng dưới bên trái của tim.","Bơm máu vào động mạch chủ.",ellipse(232,239,9,13,20)),
      organ("heart-valves","Van tim","tim","Giữa các buồng tim và tại lối ra các đại động mạch.","Giúp dòng máu đi theo một chiều.",line("M201 226 L215 228 M224 224 L241 222 M219 207 L226 211",3)),
      organ("aorta","Động mạch chủ","dong-mach","Xuất phát từ tâm thất trái, đi qua ngực xuống bụng.","Đưa máu giàu oxy từ tim đến các mô.",line("M232 214 Q247 193 231 184 Q217 176 209 188 L209 316 M209 254 L181 271 M209 270 L238 283 M209 318 L184 358 L177 435 L180 536 M209 318 L236 359 L243 434 L240 536",6)),
      organ("vena","Tĩnh mạch chủ","tinh-mach","Hai mạch lớn đổ vào tâm nhĩ phải.","Đưa máu từ cơ thể về tim.",line("M196 216 L194 177 L175 150 M194 177 L224 150 M194 216 L197 307 L177 358 L172 438 M197 307 L239 356 L248 438",6)),
      organ("pulmonary","Mạch phổi","tuan-hoan-phoi","Giữa tim và hai phổi.","Động mạch phổi đưa máu đến phổi; tĩnh mạch phổi đưa máu về tim.",line("M220 215 Q211 194 189 198 L170 213 M211 199 Q233 190 249 212",5)),
      organ("carotid","Động mạch cảnh","dong-mach","Hai bên cổ.","Cấp máu cho đầu và cổ.",mirror(line("M207 176 L199 145 L196 107",4))),
      organ("femoral","Mạch đùi","dong-mach","Dọc mặt trước đùi.","Dẫn máu đến chi dưới và từ chi dưới về tim.",mirror(line("M181 364 L176 433 L179 501",4))),
      organ("limb-vessels","Mạch chi","tuan-hoan-he-thong","Chạy dọc cánh tay và chân.","Phân phối và dẫn máu trở về từ các chi.",mirror(line("M199 168 L151 170 Q136 186 129 220 L111 278 L91 350 M180 351 L174 423 L176 503 L168 595",3)))
    ]),
    system("nervous","Hệ thần kinh","#e7b84c",[
      organ("brain","Não","than-kinh-nao","Trong hộp sọ.","Xử lý thông tin cảm giác, vận động và nhiều chức năng điều hòa.",shape("M184 55 Q178 42 190 36 Q194 25 209 29 Q226 24 235 39 Q245 44 240 58 Q243 71 228 78 Q216 87 204 78 Q185 78 184 65Z")),
      organ("cerebrum","Đại não","than-kinh-nao","Chiếm phần lớn thể tích não.","Tham gia nhận thức, cảm giác và vận động chủ ý.",shape("M185 54 Q183 35 199 31 Q220 24 234 39 Q244 50 234 62 L204 68 L187 64Z")),
      organ("cerebellum","Tiểu não","than-kinh-nao","Phía sau thân não.","Phối hợp và hiệu chỉnh vận động, giữ thăng bằng.",ellipse(224,70,10,7)),
      organ("brainstem","Thân não","than-kinh-nao","Nối não với tủy sống.","Tham gia dẫn truyền và điều hòa các chức năng sống.",shape("M205 70 Q218 66 221 78 L218 103 L207 103Z")),
      organ("spinal","Tủy sống","than-kinh-tuy-song","Trong ống sống.","Dẫn truyền tín hiệu giữa não và cơ thể, tham gia phản xạ.",line("M211 99 Q206 159 211 220 L210 309",7)),
      organ("nerves","Dây thần kinh ngoại biên","than-kinh-ngoai-bien","Tỏa từ tủy đến thân và chi.","Dẫn tín hiệu cảm giác và vận động.",mirror(line("M210 153 L160 162 L139 201 L116 275 L94 353 M210 217 L177 229 M210 286 L178 356 L175 440 L181 509 L169 610",3)))
    ]),
    system("skeleton","Hệ xương và khớp","#d5c7a6",[
      organ("skull","Hộp sọ","xuong-dau-cot-song","Bao quanh não.","Bảo vệ não và tạo khung mặt.",shape("M184 57 Q183 31 210 29 Q238 30 239 57 L234 82 L222 95 L198 95 L186 80Z")),
      organ("spine","Cột sống","xuong-dau-cot-song","Dọc đường giữa lưng.","Nâng đỡ thân và bảo vệ tủy sống.",line("M210 103 L210 340",11)),
      organ("ribs","Lồng ngực","xuong-tong-quan","Bao quanh tim và phổi.","Bảo vệ cơ quan trong ngực và hỗ trợ hô hấp.",mirror([0,1,2,3,4,5].map(i=>line(`M208 ${166+i*14} Q${156-i} ${157+i*15} 161 ${176+i*15} Q178 ${193+i*14} 207 ${180+i*14}`,3)).join(""))),
      organ("sternum","Xương ức","xuong-tong-quan","Giữa mặt trước lồng ngực.","Liên kết với sụn sườn ở phía trước.",line("M210 160 L210 245",7)),
      organ("clavicle","Xương đòn","xuong-chi-tren","Giữa xương ức và vai.","Nâng đỡ đai vai.",mirror(line("M207 155 Q180 146 150 158",7))),
      organ("scapula","Xương vai","xuong-chi-tren","Ở mặt sau lồng ngực.","Tạo diện khớp và điểm bám cho cơ vùng vai.",mirror(shape("M157 159 L183 168 L166 195Z"))),
      organ("humerus","Xương cánh tay","xuong-chi-tren","Từ vai đến khuỷu.","Tạo đòn bẩy cho vận động cánh tay.",mirror(humerus)),
      organ("forearm","Xương quay và trụ","xuong-chi-tren","Giữa khuỷu và cổ tay.","Nâng đỡ và cho phép xoay cẳng tay.",mirror(line("M116 259 L94 331 M123 260 L103 334",4))),
      organ("pelvis","Xương chậu","xuong-chi-duoi","Ở nền thân mình.","Truyền trọng lượng từ thân xuống chi dưới.",mirror(shape("M207 309 Q178 300 164 321 Q159 341 181 355 L198 370 L208 347Z"))),
      organ("femur","Xương đùi","xuong-chi-duoi","Giữa khớp háng và gối.","Nâng đỡ trọng lượng và tham gia vận động.",mirror(thigh)),
      organ("patella","Xương bánh chè","xuong-chi-duoi","Phía trước khớp gối.","Hỗ trợ cơ tứ đầu khi duỗi gối.",mirror(ellipse(183,507,7,8))),
      organ("lower-leg","Xương chày và mác","xuong-chi-duoi","Giữa gối và cổ chân.","Nâng đỡ cẳng chân và tạo khớp cổ chân.",mirror(line("M180 511 L174 607 M191 514 L186 605",5))),
      organ("hands","Xương bàn tay và bàn chân","xuong-chi-tren","Ở bàn tay và bàn chân.","Tạo nhiều khớp nhỏ giúp vận động linh hoạt.",mirror(line("M96 337 L84 366 M91 337 L76 361 M100 340 L93 370 M174 606 L160 625 L143 629 M180 610 L165 632",4)))
    ]),
    system("muscle","Hệ cơ","#d9825d",[
      organ("deltoid","Cơ delta","co-chi-tren","Bao quanh khớp vai.","Tham gia nâng và vận động cánh tay.",mirror(shape("M150 154 Q135 145 125 162 L129 183 Q144 185 153 166Z"))),
      organ("pectoralis","Cơ ngực lớn","co-dau-co-than","Mặt trước ngực.","Khép và xoay trong cánh tay.",mirror(shape("M205 159 Q177 151 154 166 L158 194 Q183 202 205 191Z"))),
      organ("biceps","Cơ nhị đầu cánh tay","co-chi-tren","Mặt trước cánh tay.","Gấp khuỷu và hỗ trợ ngửa cẳng tay.",mirror(armMuscle)),
      organ("forearm-muscle","Nhóm cơ cẳng tay","co-chi-tren","Giữa khuỷu và cổ tay.","Điều khiển cổ tay và ngón tay.",mirror(shape("M115 259 Q105 259 99 282 L89 326 Q95 334 104 322 L124 276Z"))),
      organ("rectus","Cơ thẳng bụng","co-dau-co-than","Thành trước bụng.","Gấp thân và hỗ trợ ổn định thân.",mirror(shape("M205 203 Q192 207 191 225 L192 307 Q200 319 206 308Z"))),
      organ("quadriceps","Cơ tứ đầu đùi","co-chi-duoi","Mặt trước đùi.","Duỗi khớp gối.",mirror(legMuscle)),
      organ("calf","Nhóm cơ cẳng chân","co-chi-duoi","Bao quanh cẳng chân.","Tham gia vận động cổ chân và bàn chân.",mirror(shape("M171 513 Q161 527 163 555 L167 596 Q176 605 184 583 L189 534 Q187 514 171 513Z")))
    ]),
    system("respiratory","Hệ hô hấp","#66bfe9",[
      organ("nasal","Khoang mũi","ho-hap-duong-dan","Phía trên khoang miệng.","Lọc, làm ấm và làm ẩm không khí.",shape("M196 66 Q211 58 225 67 L221 75 L199 76Z")),
      organ("pharynx","Hầu","ho-hap-duong-dan","Sau khoang mũi và miệng.","Dẫn khí xuống thanh quản.",line("M224 77 L216 98",6)),
      organ("larynx","Thanh quản","ho-hap-duong-dan","Phía trước cổ.","Dẫn khí và tham gia phát âm.",ellipse(211,119,7,10)),
      organ("trachea","Khí quản và phế quản","ho-hap-duong-dan","Từ thanh quản xuống hai phổi.","Dẫn không khí vào các nhánh phế quản.",line("M211 128 L211 187 M211 187 L181 206 M211 187 L241 206",6)),
      organ("right-lung","Phổi phải","ho-hap-phoi-co","Bên phải lồng ngực của cơ thể.","Trao đổi khí tại các phế nang.",lung),
      organ("left-lung","Phổi trái","ho-hap-phoi-co","Bên trái lồng ngực của cơ thể.","Trao đổi oxy và carbon dioxide.",`<g transform="translate(420 0) scale(-1 1)">${lung}</g>`),
      organ("diaphragm","Cơ hoành","ho-hap-phoi-co","Dưới phổi, ngăn ngực với bụng.","Co xuống khi hít vào, làm tăng thể tích lồng ngực.",line("M151 266 Q178 245 210 264 Q242 245 269 266",6))
    ]),
    system("digestive","Hệ tiêu hóa","#d99d63",[
      organ("mouth","Miệng","tieu-hoa-ong","Phần dưới mặt.","Tiếp nhận, nhai và trộn thức ăn với nước bọt.",ellipse(211,84,13,5)),
      organ("tongue","Lưỡi","tieu-hoa-ong","Trong khoang miệng.","Di chuyển thức ăn và hỗ trợ nuốt.",ellipse(211,88,8,3)),
      organ("salivary","Tuyến nước bọt","tieu-hoa-tuyen","Quanh khoang miệng và vùng hàm.","Tiết nước bọt làm ẩm thức ăn và hỗ trợ tiêu hóa.",mirror(ellipse(190,88,5,6))),
      organ("esophagus","Thực quản","tieu-hoa-ong","Sau khí quản, đi qua ngực xuống dạ dày.","Đẩy thức ăn bằng nhu động.",line("M216 101 Q218 171 215 234 L229 259",5)),
      organ("liver","Gan","tieu-hoa-tuyen","Chủ yếu ở bụng trên bên phải.","Chuyển hóa nhiều chất và tạo mật.",shape("M163 253 Q185 242 216 252 L218 270 Q195 283 161 279Z")),
      organ("gallbladder","Túi mật","tieu-hoa-tuyen","Mặt dưới gan.","Dự trữ và cô đặc mật.",ellipse(186,281,6,11,24)),
      organ("stomach","Dạ dày","tieu-hoa-ong","Bụng trên bên trái.","Trộn thức ăn với dịch vị.",shape("M226 245 Q244 237 253 251 Q262 267 246 280 Q232 291 220 282 L215 270 Q237 267 226 245Z")),
      organ("pancreas","Tụy","tieu-hoa-tuyen","Phía sau dạ dày.","Tiết enzyme tiêu hóa và hormone điều hòa đường huyết.",shape("M191 289 Q206 280 225 283 L247 275 Q252 282 239 290 L200 298Z")),
      organ("small-intestine","Ruột non","tieu-hoa-ruot","Giữa ổ bụng.","Tiêu hóa và hấp thu phần lớn dưỡng chất.",line("M180 306 Q197 300 214 309 T244 310 Q254 318 240 325 L182 325 Q169 335 190 341 L237 340 Q249 347 233 354 L195 354",6)),
      organ("colon","Đại tràng","tieu-hoa-ruot","Bao quanh phần lớn ruột non.","Hấp thu nước và góp phần tạo phân.",line("M174 352 L169 312 Q168 296 183 297 L243 297 Q256 296 254 310 L250 344 Q247 360 224 360 L211 371",9)),
      organ("appendix","Ruột thừa","tieu-hoa-ruot","Nối với manh tràng ở bụng dưới bên phải.","Chứa mô lympho và có vai trò trong miễn dịch ruột.",line("M174 351 Q165 355 172 365",4)),
      organ("rectum","Trực tràng","tieu-hoa-ruot","Trong chậu hông, tiếp nối đại tràng sigma.","Chứa phân trước khi thải ra ngoài.",line("M211 368 L211 386",7))
    ]),
    system("urinary","Hệ tiết niệu","#77a8f5",[
      organ("right-kidney","Thận phải","tiet-nieu-than","Sau phúc mạc, bên phải cột sống.","Lọc máu và điều hòa nước, điện giải.",kidney),
      organ("left-kidney","Thận trái","tiet-nieu-than","Sau phúc mạc, thường cao hơn thận phải.","Tạo nước tiểu và tham gia điều hòa nội môi.",`<g transform="translate(420 -8) scale(-1 1)">${kidney}</g>`),
      organ("ureters","Niệu quản","tiet-nieu-duong-dan","Từ mỗi thận đến bàng quang.","Dẫn nước tiểu bằng nhu động.",mirror(line("M177 302 Q181 326 198 353",4))),
      organ("bladder","Bàng quang","tiet-nieu-duong-dan","Trong chậu hông, sau xương mu.","Dự trữ nước tiểu.",shape("M193 352 Q210 344 227 352 L224 367 Q211 383 196 369Z")),
      organ("urethra","Niệu đạo","tiet-nieu-duong-dan","Từ cổ bàng quang ra ngoài.","Dẫn nước tiểu ra khỏi cơ thể.",line("M210 373 L210 390",5))
    ]),
    system("skin","Hệ da","#dc9b88",[
      organ("skin-surface","Da","da-cau-tao","Bao phủ bề mặt cơ thể.","Bảo vệ, cảm nhận và tham gia điều hòa thân nhiệt.",shape("M187 47 Q191 28 210 28 Q230 28 236 47 L236 78 Q230 99 218 105 L202 105 Q187 96 184 78Z")),
      organ("epidermis","Biểu bì","da-cau-tao","Lớp ngoài cùng của da.","Tạo hàng rào bảo vệ bề mặt.",shape("M162 180 Q210 165 258 180 L255 188 Q210 175 165 189Z")),
      organ("dermis","Trung bì","da-cau-tao","Dưới biểu bì.","Chứa mô liên kết, mạch máu, thần kinh và phần phụ da.",shape("M165 190 Q210 177 255 190 L251 217 Q210 205 169 217Z")),
      organ("hair","Lông và nang lông","da-phan-phu","Trong da ở nhiều vùng cơ thể.","Lông mọc từ nang và góp phần cảm nhận.",line("M191 210 L184 178 L178 164",4)),
      organ("sebaceous","Tuyến bã","da-phan-phu","Thường nối với nang lông trong trung bì.","Tiết bã nhờn giúp bôi trơn da và lông.",ellipse(188,192,5,4)),
      organ("sweat","Tuyến mồ hôi","da-phan-phu","Trong trung bì hoặc sâu hơn.","Tiết mồ hôi giúp điều hòa nhiệt.",line("M231 182 L231 207 q-12 7 0 14 q13 4 12-7 q-3-9-12-7",3))
    ]),
    system("lymphatic","Hệ bạch huyết và miễn dịch","#65c899",[
      organ("lymph-vessels","Mạch bạch huyết","bach-huyet-tong-quan","Phân bố ở nhiều mô và chạy dọc chi.","Dẫn dịch bạch huyết về hệ tĩnh mạch.",mirror(line("M201 165 L170 174 L139 220 L114 278 L94 334 M201 260 L180 323 L175 400 L177 484 L169 585",3))),
      organ("lymph-nodes","Hạch bạch huyết","bach-huyet-hach","Tập trung ở cổ, nách và bẹn.","Lọc bạch huyết và là nơi tế bào miễn dịch hoạt động.",mirror([ [192,119],[184,131],[151,174],[145,187],[181,335],[174,347] ].map(([x,y])=>ellipse(x,y,4,6)).join(""))),
      organ("thymus","Tuyến ức","bach-huyet-tong-quan","Phía trước trung thất.","Nơi tế bào T trưởng thành.",shape("M201 173 Q210 160 216 173 L222 191 Q211 204 201 192Z")),
      organ("spleen","Lách","bach-huyet-tong-quan","Bụng trên bên trái.","Lọc máu và tham gia đáp ứng miễn dịch.",ellipse(253,266,9,17,20)),
      organ("tonsils","Amidan","mien-dich-dap-ung","Vùng hầu.","Tham gia nhận diện tác nhân đi vào qua miệng và mũi.",mirror(ellipse(200,91,4,6))),
      organ("marrow","Tủy xương","mien-dich-dap-ung","Trong khoang một số xương.","Tủy đỏ tạo các tế bào máu.",mirror(line("M181 386 L181 467",4)))
    ]),
    system("endocrine","Hệ nội tiết","#b89aef",[
      organ("pituitary","Tuyến yên","noi-tiet-tong-quan","Ở nền sọ, dưới vùng hạ đồi.","Tiết hormone điều hòa nhiều tuyến và chức năng cơ thể.",ellipse(211,78,5,5)),
      organ("pineal","Tuyến tùng","noi-tiet-tong-quan","Gần trung tâm não.","Tiết melatonin tham gia điều hòa nhịp ngày đêm.",ellipse(221,59,4,4)),
      organ("thyroid","Tuyến giáp","noi-tiet-tuyen-giap","Trước khí quản ở cổ.","Tiết hormone tuyến giáp điều hòa chuyển hóa.",mirror(ellipse(202,125,6,11,-20))),
      organ("parathyroid","Tuyến cận giáp","noi-tiet-tong-quan","Thường nằm phía sau tuyến giáp.","Tiết hormone tham gia điều hòa canxi.",mirror(ellipse(201,121,2.5,4))),
      organ("adrenal","Tuyến thượng thận","noi-tiet-tong-quan","Phía trên mỗi thận.","Tiết các hormone như cortisol và aldosterone.",mirror(shape("M158 275 Q167 257 177 273 L176 280 L158 282Z"))),
      organ("endocrine-pancreas","Tụy nội tiết","noi-tiet-tong-quan","Trong tụy, ở bụng trên.","Các đảo tụy tiết insulin và glucagon.",line("M193 289 Q218 280 246 281",7)),
      organ("gonads","Tuyến sinh dục","noi-tiet-tong-quan","Buồng trứng hoặc tinh hoàn tùy cơ thể.","Tiết hormone sinh dục.",mirror(ellipse(192,351,6,8)))
    ]),
    system("reproductive","Hệ sinh sản","#e28bb9",[
      variant(organ("ovaries","Buồng trứng","","Hai bên tử cung trong chậu hông.","Tạo noãn và tiết hormone sinh dục.",mirror(ellipse(184,346,7,5))),"female"),
      variant(organ("uterus","Tử cung","","Trong chậu hông, giữa bàng quang và trực tràng.","Là nơi phôi làm tổ và thai phát triển.",shape("M197 335 Q210 330 223 335 L221 349 L214 362 L214 376 L206 376 L206 362 L199 349Z")),"female"),
      variant(organ("uterine-tubes","Vòi tử cung","","Từ tử cung hướng về buồng trứng.","Vận chuyển noãn về tử cung.",mirror(line("M200 339 Q191 329 181 339",4))),"female"),
      variant(organ("vagina","Âm đạo","","Từ cổ tử cung đến ngoài cơ thể.","Là ống cơ nối cổ tử cung với bên ngoài.",line("M210 375 L210 391",6)),"female"),
      variant(organ("prostate","Tuyến tiền liệt","","Dưới bàng quang, quanh đoạn đầu niệu đạo.","Tiết dịch góp phần tạo tinh dịch.",ellipse(210,369,11,8)),"male"),
      variant(organ("testes","Tinh hoàn","","Trong bìu.","Tạo tinh trùng và tiết testosterone.",mirror(ellipse(200,390,7,10))),"male"),
      variant(organ("vas-deferens","Ống dẫn tinh","","Từ mào tinh đi vào chậu hông.","Dẫn tinh trùng về ống phóng tinh.",mirror(line("M200 382 Q180 359 193 330 L205 349",4))),"male"),
      variant(organ("seminal-vesicles","Túi tinh","","Phía sau bàng quang.","Tiết dịch góp phần nuôi dưỡng tinh trùng.",mirror(ellipse(201,353,6,9,-20))),"male")
    ])
  ];
})();
