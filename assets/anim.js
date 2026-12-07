/* Animasi berlangkah untuk Kad Ilmu (rekaan asli, SVG + CSS).
   Setiap animasi: {cap:[ayat setiap langkah], svg:"<svg ...>", ui?:"html kawalan", init?(box,api)}.
   Kelas s0..sN ditambah pada <svg> secara terkumpul ikut langkah semasa. */
(function(){
const A=window.ANIM={};
const T=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" fill="${o.c||"#fff"}" font-family="Nunito,sans-serif" font-weight="${o.w||800}" font-size="${o.s||14}" text-anchor="${o.a||"middle"}"${o.cls?` class="${o.cls}"`:""}>${s}</text>`};
const SV=(id,body,css,vb)=>`<svg class="an a-${id}" viewBox="${vb||"0 0 400 240"}" xmlns="http://www.w3.org/2000/svg" role="img"><style>.a-${id} .fb{transform-box:fill-box;transform-origin:center}${css||""}</style>${body}</svg>`;
const SUN=(x,y,r)=>`<g class="sun"><circle cx="${x}" cy="${y}" r="${r+10}" fill="rgba(255,210,63,.25)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd23f"/></g>`;
const ARR=(x1,y1,x2,y2,c,cls)=>{const a=Math.atan2(y2-y1,x2-x1),h=9;return `<g class="${cls||""}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M${x2} ${y2}L${x2-h*Math.cos(a-.5)} ${y2-h*Math.sin(a-.5)}L${x2-h*Math.cos(a+.5)} ${y2-h*Math.sin(a+.5)}z" fill="${c}"/></g>`};
const show=(id,k)=>`.a-${id} .k${k}{opacity:0;transition:opacity .6s}.a-${id}.s${k} .k${k}{opacity:1}`;
const shows=(id,n)=>Array.from({length:n},(_,k)=>show(id,k)).join("");

/* ===== Jirim: zarah (interaktif) ===== */
A.zarah={cap:["Pepejal: zarah tersusun sangat rapat dan hanya bergetar di tempatnya. Sebab itu pepejal ada bentuk tetap.","Dipanaskan: zarah dapat tenaga dan bergerak lebih laju sambil menggelongsor. Pepejal melebur menjadi cecair, mengikut bentuk bekas.","Dipanaskan lagi: zarah bergerak sangat laju dan bebas ke semua arah. Cecair mendidih menjadi gas yang memenuhi seluruh bekas."],
 svg:SV("zarah",`<rect x="90" y="20" width="220" height="200" rx="10" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/><g id="zp"></g><rect x="330" y="30" width="18" height="170" rx="9" fill="rgba(255,255,255,.15)"/><rect id="zth" x="333" y="150" width="12" height="47" rx="6" fill="#ff4f6d"/><circle cx="339" cy="206" r="14" fill="#ff4f6d"/>${T(200,14,"",{s:14,c:"#ffc83d"}).replace("<text","<text id=\"zlb\"")}<g id="zfire" opacity="0"><path d="M170 232c0-14 10-16 10-28 8 8 14 16 10 28zM210 232c0-14 10-16 10-28 8 8 14 16 10 28z" fill="#ff9a3d"/></g>`),
 ui:`<label class="aslide">Suhu <input type="range" min="0" max="100" value="5" data-k="suhu"></label>`,
 init(box,api){const g=box.querySelector("#zp"),N=24,P=[];for(let i=0;i<N;i++){const c=document.createElementNS("http://www.w3.org/2000/svg","circle");c.setAttribute("r","11");c.setAttribute("fill",["#7cc4ff","#3d8bff","#5ab8ff"][i%3]);c.setAttribute("stroke","#fff");c.setAttribute("stroke-width","1.5");g.appendChild(c);
   P.push({hx:128+(i%6)*29,hy:205-Math.floor(i/6)*29-14,x:0,y:0,vx:(Math.random()-.5)*4,vy:(Math.random()-.5)*4,c})}
  P.forEach(p=>{p.x=p.hx;p.y=p.hy});let st=0,temp=5;const sl=box.querySelector("[data-k=suhu]"),lb=box.querySelector("#zlb"),th=box.querySelector("#zth"),fire=box.querySelector("#zfire");
  const setT=t=>{temp=t;sl.value=t;st=t<34?0:t<67?1:2;lb.textContent=["PEPEJAL","CECAIR","GAS"][st]+` · ${Math.round(t)}°`;const h=10+t*1.4;th.setAttribute("y",197-h);th.setAttribute("height",h);fire.setAttribute("opacity",t>10?1:0)};
  sl.addEventListener("input",()=>{setT(+sl.value);api.go(st,true)});
  api.onStep=k=>setT([5,50,95][k]);setT(5);
  const tick=()=>{if(!document.body.contains(box))return;const sp=.4+temp/22;
   P.forEach((p,i)=>{if(st===0){p.x=p.hx+(Math.random()-.5)*(1+temp/8);p.y=p.hy+(Math.random()-.5)*(1+temp/8)}
    else{p.x+=p.vx*sp*.6;p.y+=p.vy*sp*.6;if(st===1){p.vy+=.25;if(p.y>205){p.y=205;p.vy*=-.5}if(p.y<120){p.vy+=.4}}
     if(p.x<102||p.x>298){p.vx*=-1;p.x=Math.max(102,Math.min(298,p.x))}if(p.y<32||p.y>208){p.vy*=-1;p.y=Math.max(32,Math.min(208,p.y))}
     if(st===2&&Math.random()<.02){p.vx=(Math.random()-.5)*6;p.vy=(Math.random()-.5)*6}}
    p.c.setAttribute("cx",p.x.toFixed(1));p.c.setAttribute("cy",p.y.toFixed(1))});requestAnimationFrame(tick)};tick()}};

/* ===== Kitar air ===== */
A.kitarAir={cap:["Matahari memanaskan air di laut, sungai dan tasik.","Penyejatan: air bertukar menjadi wap air dan naik ke udara.","Kondensasi: di atas, wap air menyejuk dan menjadi titisan air kecil. Awan terbentuk.","Kerpasan: titisan air bergabung, menjadi berat dan jatuh sebagai hujan.","Air hujan mengalir ke sungai dan kembali ke laut. Kitar bermula semula!"],
 svg:SV("kitarAir",`<rect width="400" height="240" fill="#0f2b66"/>${SUN(60,46,24)}<path d="M240 240L320 120l80 120z" fill="#3a6b4a"/><path d="M300 150l20-30 20 30z" fill="#fff" opacity=".8"/><path d="M0 190q50-10 100 0t100 0 120 0V240H0z" fill="#2b7bd6"/><path class="wave" d="M0 196q25-6 50 0t50 0 50 0 50 0 50 0" stroke="#7cc4ff" stroke-width="3" fill="none"/>
 <g class="k1">${[40,90,140].map((x,i)=>`<path class="vap" style="animation-delay:${i*.5}s" d="M${x} 180q-8-15 0-30t0-30 0-30" stroke="#d8ecff" stroke-width="3" fill="none" stroke-dasharray="6 8"/>`).join("")}${T(95,110,"Penyejatan",{c:"#d8ecff",cls:"lbl"})}</g>
 <g class="k2 fb cloud"><ellipse cx="200" cy="50" rx="60" ry="22" fill="#e6ecfb"/><ellipse cx="170" cy="40" rx="30" ry="20" fill="#f2f6ff"/><ellipse cx="230" cy="38" rx="34" ry="22" fill="#f2f6ff"/>${T(200,90,"Kondensasi",{c:"#d8ecff"})}</g>
 <g class="k3">${[175,195,215,235,255].map((x,i)=>`<line class="drop" style="animation-delay:${i*.15}s" x1="${x}" y1="70" x2="${x-4}" y2="82" stroke="#7cc4ff" stroke-width="3" stroke-linecap="round"/>`).join("")}${T(290,95,"Kerpasan",{c:"#7cc4ff"})}</g>
 <g class="k4"><path class="riv" d="M300 160q-20 10-30 20t-60 14" stroke="#5ab8ff" stroke-width="6" fill="none" stroke-dasharray="10 8" stroke-linecap="round"/>${T(320,215,"Air larian",{c:"#fff"})}</g>`,
 `${shows("kitarAir",5)}.a-kitarAir .sun{animation:pz 2s infinite}.a-kitarAir .vap{animation:up 2s linear infinite}.a-kitarAir .drop{animation:fall .9s linear infinite}.a-kitarAir .riv{animation:flow 1s linear infinite}.a-kitarAir.s2 .cloud{animation:grow 3s ease-in-out infinite}.a-kitarAir.s3 .cloud ellipse{fill:#9fb0cf}
 @keyframes pz{50%{opacity:.75}}@keyframes up{to{stroke-dashoffset:-28}}@keyframes fall{to{transform:translateY(90px);opacity:0}}@keyframes flow{to{stroke-dashoffset:-36}}@keyframes grow{50%{transform:scale(1.08)}}`)};

/* ===== Pantulan (interaktif) ===== */
A.pantulan={cap:["Sinar tuju datang dari sumber cahaya dan mengena cermin satah.","Garis normal ialah garis 90° dengan cermin, pada titik sinar mengena.","Cahaya dipantulkan. Sinar yang terpantul dipanggil sinar pantulan.","Hukum pantulan: sudut tuju SAMA dengan sudut pantulan. Gerakkan gelangsar untuk cuba!"],
 svg:SV("pantulan",`<rect x="40" y="196" width="320" height="12" fill="#a9d8ff" stroke="#fff" stroke-width="2"/><path d="M40 208h320" stroke="#6b7fa8" stroke-width="6" stroke-dasharray="4 6"/>${T(200,230,"Cermin satah",{c:"#a9d8ff"})}
 <line class="k1" x1="200" y1="196" x2="200" y2="40" stroke="#fff" stroke-width="2" stroke-dasharray="6 6"/><g class="k1">${T(200,32,"Normal",{s:12})}</g>
 <g id="pI"><line id="li" stroke="#ffd23f" stroke-width="4" stroke-linecap="round" class="ray"/><circle id="src" r="10" fill="#ffd23f"/></g>
 <line id="lr" class="k2 ray" stroke="#ff9a3d" stroke-width="4" stroke-linecap="round"/>
 <g class="k3"><text id="ti" fill="#ffd23f" font-family="Nunito" font-weight="900" font-size="14" text-anchor="middle"></text><text id="tr" fill="#ff9a3d" font-family="Nunito" font-weight="900" font-size="14" text-anchor="middle"></text></g>`,
 `${shows("pantulan",4)}.a-pantulan .ray{stroke-dasharray:10 7;animation:ry .8s linear infinite}@keyframes ry{to{stroke-dashoffset:-17}}`),
 ui:`<label class="aslide">Sudut tuju <input type="range" min="15" max="70" value="40" data-k="sd"></label>`,
 init(box){const sl=box.querySelector("[data-k=sd]"),q=s=>box.querySelector(s);
  const draw=()=>{const a=+sl.value*Math.PI/180,L=150,sx=200-L*Math.sin(a),sy=196-L*Math.cos(a),rx=200+L*Math.sin(a),ry=196-L*Math.cos(a);
   q("#li").setAttribute("x1",sx);q("#li").setAttribute("y1",sy);q("#li").setAttribute("x2",200);q("#li").setAttribute("y2",196);q("#src").setAttribute("cx",sx);q("#src").setAttribute("cy",sy);
   q("#lr").setAttribute("x1",200);q("#lr").setAttribute("y1",196);q("#lr").setAttribute("x2",rx);q("#lr").setAttribute("y2",ry);
   q("#ti").setAttribute("x",194);q("#ti").setAttribute("y",184);q("#ti").setAttribute("text-anchor","end");q("#ti").textContent="i = "+sl.value+"°";q("#tr").setAttribute("x",206);q("#tr").setAttribute("y",184);q("#tr").setAttribute("text-anchor","start");q("#tr").textContent="r = "+sl.value+"°"};
  sl.addEventListener("input",draw);draw()}};

/* ===== Prisma ===== */
const RB=["#ff3b3b","#ff8a1f","#ffe23d","#3ddc6b","#3d8bff","#5b3dff","#b04dff"];
A.prisma={cap:["Cahaya putih (cahaya matahari) bergerak ke arah prisma kaca.","Cahaya dibiaskan (dibengkokkan) apabila masuk ke dalam kaca.","Cahaya putih terurai kepada tujuh warna: merah, jingga, kuning, hijau, biru, indigo, ungu. Ini dipanggil penyebaran cahaya. Pelangi terbentuk dengan cara yang sama!"],
 svg:SV("prisma",`<path d="M200 40L280 190H120z" fill="rgba(180,220,255,.22)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><line x1="10" y1="140" x2="160" y2="115" stroke="#fff" stroke-width="6" class="w"/><g class="k1"><line x1="160" y1="115" x2="238" y2="125" stroke="#fff" stroke-width="5" opacity=".8"/></g>
 <g class="k2">${RB.map((c,i)=>`<line class="rb" style="animation-delay:${i*.12}s" x1="238" y1="125" x2="320" y2="${96+i*14}" stroke="${c}" stroke-width="5"/>`).join("")}${["Merah","Jingga","Kuning","Hijau","Biru","Indigo","Ungu"].map((n,i)=>T(326,100+i*14,n,{s:11,a:"start",c:RB[i]})).join("")}</g>`,
 `${shows("prisma",3)}.a-prisma .w{stroke-dasharray:14 8;animation:ry .7s linear infinite}.a-prisma .rb{stroke-dasharray:180;stroke-dashoffset:180}.a-prisma.s2 .rb{animation:dr 1s forwards}@keyframes dr{to{stroke-dashoffset:0}}@keyframes ry{to{stroke-dashoffset:-22}}`)};

/* ===== Segi tiga api (interaktif) ===== */
A.api={cap:["Api perlukan TIGA perkara: haba, oksigen dan bahan api. Inilah segi tiga api.","Selagi ketiga-tiganya ada, api terus menyala.","Buang SATU sahaja, api padam! Contoh: tutup dengan selimut basah membuang oksigen. Cuba tekan butang di bawah."],
 svg:SV("api",`<path d="M200 30L330 210H70z" fill="none" stroke="#ffc83d" stroke-width="5" stroke-linejoin="round" class="tri"/><g class="k0"><g class="sH">${T(110,110,"HABA",{s:15,c:"#ff6a3d"})}</g><g class="sO">${T(290,110,"OKSIGEN",{s:15,c:"#7cc4ff"})}</g><g class="sF">${T(200,232,"BAHAN API",{s:15,c:"#c9a26b"})}</g></g>
 <g class="flame fb"><path d="M200 190c-40 0-50-30-36-56 6 14 14 16 18 10-6-24 6-44 26-60 0 22 30 34 28 64 6-4 10-12 10-20 14 20 10 62-46 62z" fill="#ff7a1a"/><path d="M200 190c-20 0-26-16-18-30 4 8 10 8 12 4 0-14 8-22 16-30 2 16 20 22 14 40-2 10-10 16-24 16z" fill="#ffd23f"/></g>
 <g class="out" opacity="0">${T(200,150,"Api padam!",{s:22,c:"#7cc4ff"})}<path d="M190 120q-10-20 6-30M206 118q10-22-4-36" stroke="#a9b8e6" stroke-width="3" fill="none"/></g><rect x="150" y="198" width="100" height="10" rx="3" fill="#8a5a2b"/>`,
 `${shows("api",1)}.a-api .flame{animation:fl .5s ease-in-out infinite alternate;transition:opacity .6s,transform .6s}@keyframes fl{to{transform:scale(1.06,1.1) skewX(3deg)}}.a-api.s2:not(.on) .flame,.a-api.offH .flame,.a-api.offO .flame,.a-api.offF .flame{opacity:0;transform:scale(.2)}.a-api.s2:not(.on) .out,.a-api.offH .out,.a-api.offO .out,.a-api.offF .out{opacity:1}.a-api .out{transition:opacity .6s}.a-api.offH .sH,.a-api.offO .sO,.a-api.offF .sF{opacity:.2;text-decoration:line-through}`),
 ui:`<div class="abtn"><button data-o="offO">Tutup dengan selimut (buang oksigen)</button><button data-o="offH">Sembur air (buang haba)</button><button data-o="offF">Alihkan kayu (buang bahan api)</button><button data-o="">Nyalakan semula</button></div>`,
 init(box,api){const svg=box.querySelector("svg");box.querySelectorAll("[data-o]").forEach(b=>b.addEventListener("click",()=>{api.pause();svg.classList.remove("offH","offO","offF");svg.classList.add("on");if(b.dataset.o)svg.classList.add(b.dataset.o)}));api.onStep=()=>{svg.classList.remove("offH","offO","offF","on")}}};

/* ===== Fotosintesis ===== */
A.fotosintesis={cap:["Daun menyerap cahaya matahari menggunakan klorofil (bahan hijau).","Akar menyerap air dari tanah. Air dibawa naik ke daun.","Daun mengambil karbon dioksida dari udara melalui liang kecil (stoma).","Hasilnya: glukosa (makanan tumbuhan) dan oksigen dibebaskan ke udara. Karbon dioksida + air → glukosa + oksigen."],
 svg:SV("fotosintesis",`<rect y="200" width="400" height="40" fill="#5a3a1a"/>${SUN(50,40,22)}<g class="k0">${[0,1,2].map(i=>`<line class="ray" x1="${70+i*10}" y1="${60+i*6}" x2="${170+i*8}" y2="${100+i*8}" stroke="#ffd23f" stroke-width="3" stroke-dasharray="8 6"/>`).join("")}</g>
 <path d="M200 200V90" stroke="#3a8a3a" stroke-width="8"/><path d="M200 130c-50 0-70-30-70-50 40 0 70 20 70 50zM200 110c50 0 70-30 70-50-40 0-70 20-70 50z" fill="#3fbf5a" stroke="#fff" stroke-width="2"/><path d="M200 200c-10 14-30 20-40 30M200 200c10 14 30 20 40 30M200 200v34" stroke="#c9a26b" stroke-width="4" fill="none"/>
 <g class="k1"><path class="wat" d="M200 232V120" stroke="#5ab8ff" stroke-width="4" stroke-dasharray="6 10"/>${T(250,226,"Air",{c:"#7cc4ff"})}</g>
 <g class="k2"><g class="co2">${[0,1,2].map(i=>`<circle cx="${340-i*14}" cy="${70+i*12}" r="6" fill="#a9b8e6"/>`).join("")}</g>${T(345,52,"CO₂",{c:"#a9b8e6"})}</g>
 <g class="k3"><g class="o2">${[0,1,2].map(i=>`<circle cx="${120-i*16}" cy="${90-i*10}" r="7" fill="none" stroke="#7cf0c0" stroke-width="2.5"/>`).join("")}</g>${T(80,140,"O₂",{c:"#7cf0c0"})}<rect x="168" y="150" width="64" height="22" rx="6" fill="#ffc83d"/>${T(200,166,"glukosa",{s:12,c:"#3a2600"})}</g>`,
 `${shows("fotosintesis",4)}.a-fotosintesis .ray{animation:ry .8s linear infinite}.a-fotosintesis .wat{animation:ry .7s linear infinite reverse}.a-fotosintesis .co2{animation:in 2s ease-in-out infinite}.a-fotosintesis .o2{animation:out 2.4s ease-in-out infinite}@keyframes ry{to{stroke-dashoffset:-28}}@keyframes in{0%{transform:translate(0,0)}100%{transform:translate(-100px,30px);opacity:0}}@keyframes out{0%{transform:translate(60px,20px);opacity:0}100%{transform:translate(-20px,-30px);opacity:1}}`)};

/* ===== Pendebungaan ===== */
const FLW=(x,c)=>`<path d="M${x} 230V140" stroke="#3a8a3a" stroke-width="5"/>${[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="118" rx="12" ry="24" fill="${c}" transform="rotate(${a} ${x} 140)"/>`).join("")}<circle cx="${x}" cy="140" r="11" fill="#ffd23f"/>`;
A.debunga={cap:["Lebah hinggap pada bunga pertama untuk menghisap nektar. Debunga (serbuk kuning) melekat pada badannya.","Lebah terbang ke bunga kedua sambil membawa debunga.","Debunga jatuh pada stigma bunga kedua. Inilah pendebungaan!","Selepas persenyawaan, bunga menjadi buah yang mengandungi biji benih."],
 svg:SV("debunga",`${FLW(80,"#ff6fb5")}${FLW(320,"#ff6fb5")}<g class="k3 fruit"><circle cx="320" cy="140" r="26" fill="#ff4f4f" stroke="#fff" stroke-width="2"/><path d="M320 114v-10" stroke="#3a8a3a" stroke-width="4"/></g>
 <g class="bee"><ellipse cx="0" cy="0" rx="16" ry="11" fill="#ffd23f" stroke="#0c1730" stroke-width="2"/><path d="M-4-10v20M5-10v20" stroke="#0c1730" stroke-width="4"/><ellipse cx="-4" cy="-14" rx="9" ry="6" fill="rgba(255,255,255,.75)" class="wing"/><circle cx="14" cy="-2" r="2" fill="#0c1730"/><g class="pol"><circle cx="-8" cy="8" r="3" fill="#ffb000"/><circle cx="2" cy="10" r="3" fill="#ffb000"/></g></g>`,
 `${shows("debunga",4)}.a-debunga .bee{transform:translate(80px,100px);transition:transform 2.4s ease-in-out}.a-debunga.s1 .bee{transform:translate(200px,50px)}.a-debunga.s2 .bee{transform:translate(320px,100px)}.a-debunga.s3 .bee{transform:translate(420px,30px)}.a-debunga .pol{opacity:0;transition:opacity .5s}.a-debunga.s0 .pol{opacity:1}.a-debunga.s2 .pol{opacity:0}.a-debunga .wing{animation:wg .12s infinite alternate}@keyframes wg{to{transform:scaleY(.4)}}.a-debunga .fruit{transition:opacity 1s}`)};

/* ===== Percambahan ===== */
A.cambah={cap:["Biji benih ditanam di dalam tanah lembap.","Biji benih menyerap air dan mengembang.","Akar keluar dahulu dan tumbuh ke bawah.","Pucuk tumbuh ke atas ke arah cahaya, kemudian daun pertama terbuka. Biji benih perlukan air, udara dan suhu yang sesuai."],
 svg:SV("cambah",`<rect width="400" height="120" fill="#13306b"/><rect y="120" width="400" height="120" fill="#6b4320"/>${[60,140,260,330].map(x=>`<circle cx="${x}" cy="${160+x%40}" r="3" fill="#8a5a2b"/>`).join("")}
 <ellipse class="seed fb" cx="200" cy="160" rx="18" ry="12" fill="#e0b060" stroke="#fff" stroke-width="2"/>
 <g class="k1">${[0,1,2].map(i=>`<circle class="dr" style="animation-delay:${i*.4}s" cx="${170+i*30}" cy="126" r="4" fill="#5ab8ff"/>`).join("")}</g>
 <path class="k2 root" d="M200 170c-2 20 6 30 0 50M200 190c-14 6-20 14-26 24M200 196c12 6 18 12 22 22" stroke="#f2e6cc" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="k3 shoot"><path d="M200 150V80" stroke="#3fbf5a" stroke-width="6"/><path d="M200 90c-30 0-40-20-40-30 26 0 40 14 40 30zM200 90c30 0 40-20 40-30-26 0-40 14-40 30z" fill="#3fbf5a" stroke="#fff" stroke-width="2"/></g>`,
 `${shows("cambah",4)}.a-cambah.s1 .seed{transform:scale(1.3)}.a-cambah .seed{transition:transform 1s}.a-cambah .dr{animation:sk 1.2s infinite}@keyframes sk{to{transform:translateY(30px);opacity:0}}.a-cambah .root{stroke-dasharray:140;stroke-dashoffset:140}.a-cambah.s2 .root{animation:dr 2s forwards}.a-cambah .shoot{transform-origin:200px 150px;transform:scaleY(0);transition:transform 2s,opacity .6s}.a-cambah.s3 .shoot{transform:scaleY(1)}@keyframes dr{to{stroke-dashoffset:0}}`)};

/* ===== Lapisan Bumi ===== */
A.lapisan={cap:["Bumi berbentuk sfera. Mari lihat bahagian dalamnya.","Kerak: lapisan paling luar dan paling nipis. Kita tinggal di atas kerak.","Mantel: lapisan paling tebal, terdiri daripada batuan separa lebur.","Teras luar: logam besi dan nikel dalam bentuk cecair.","Teras dalam: logam pepejal di pusat Bumi, paling panas!"],
 svg:SV("lapisan",`<circle cx="160" cy="120" r="100" fill="#2b7bd6"/><path d="M160 20a100 100 0 0 1 0 200z" fill="#3fa86a" opacity=".9"/><g class="cut"><path d="M160 120L160 20A100 100 0 0 1 260 120z" fill="#6b4320"/>
 <g class="k1"><path d="M160 120L160 22A98 98 0 0 1 258 120z" fill="#8a5a2b"/></g><g class="k2"><path d="M160 120L160 30A90 90 0 0 1 250 120z" fill="#e06a2a"/></g><g class="k3"><path d="M160 120L160 75A45 45 0 0 1 205 120z" fill="#ffb000"/></g><g class="k4"><path d="M160 120L160 98A22 22 0 0 1 182 120z" fill="#fff1b8"/></g></g>
 <g class="k1">${ARR(300,40,248,62,"#fff")}${T(330,36,"Kerak",{a:"start"}).replace('x="330"','x="304"')}</g><g class="k2">${ARR(300,90,238,94,"#fff")}${T(304,94,"Mantel",{a:"start"})}</g><g class="k3">${ARR(300,140,200,112,"#fff")}${T(304,144,"Teras luar",{a:"start"})}</g><g class="k4">${ARR(300,190,176,118,"#fff")}${T(304,194,"Teras dalam",{a:"start"})}</g>`,
 `${shows("lapisan",5)}`)};

/* ===== Kitar oksigen dan karbon dioksida ===== */
A.kitarO2={cap:["Manusia dan haiwan menyedut oksigen untuk respirasi.","Manusia menghembus karbon dioksida ke udara.","Tumbuhan mengambil karbon dioksida untuk fotosintesis.","Tumbuhan membebaskan oksigen. Kitar ini menjaga kandungan oksigen dan karbon dioksida di udara seimbang."],
 svg:SV("kitarO2",`<circle cx="80" cy="90" r="22" fill="#ffc8a0"/><path d="M50 200v-60a30 30 0 0 1 60 0v60z" fill="#3d8bff"/><path d="M320 200V120" stroke="#8a5a2b" stroke-width="12"/><circle cx="320" cy="100" r="50" fill="#3fbf5a"/><circle cx="290" cy="80" r="30" fill="#4fd06a"/>
 <path id="o2p" d="M280 60Q200 10 110 80" fill="none"/><path id="co2p" d="M110 110Q200 170 280 120" fill="none"/>
 <g class="k0 k3">${ARR(280,60,112,78,"#7cf0c0")}${T(200,30,"Oksigen",{c:"#7cf0c0"})}<circle r="7" fill="none" stroke="#7cf0c0" stroke-width="3"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#o2p"/></animateMotion></circle></g>
 <g class="k1 k2">${ARR(110,110,278,120,"#a9b8e6")}${T(200,180,"Karbon dioksida",{c:"#a9b8e6"})}<circle r="7" fill="#a9b8e6"><animateMotion dur="2.4s" repeatCount="indefinite"><mpath href="#co2p"/></animateMotion></circle></g>`,
 `.a-kitarO2 .k0,.a-kitarO2 .k1{opacity:0;transition:opacity .6s}.a-kitarO2.s0 .k0{opacity:1}.a-kitarO2.s1 .k1{opacity:1}`)};

/* ===== Peringkat hidup manusia ===== */
const PER=(x,h,c,lbl)=>`<g><circle cx="${x}" cy="${200-h}" r="${h*.17}" fill="#ffc8a0"/><path d="M${x-h*.16} 200V${200-h*.78}a${h*.16} ${h*.16} 0 0 1 ${h*.32} 0V200z" fill="${c}"/>${T(x,224,lbl,{s:12})}</g>`;
A.hidupManusia={cap:["Bayi: baru dilahirkan, minum susu dan banyak tidur.","Kanak-kanak: membesar dengan cepat, belajar bercakap, berjalan dan bersekolah.","Remaja: badan bertambah tinggi dan berat dengan pesat.","Dewasa: tumbesaran berhenti. Boleh bekerja dan mempunyai keluarga.","Warga emas: rambut beruban dan badan menjadi lemah. Kita perlu menghormati dan menjaga mereka."],
 svg:SV("hidupManusia",`<line x1="10" y1="200" x2="390" y2="200" stroke="#fff" stroke-width="2"/><g class="k0">${PER(45,40,"#ff6fb5","Bayi")}</g><g class="k1">${PER(120,80,"#3d8bff","Kanak-kanak")}</g><g class="k2">${PER(200,130,"#2ee59d","Remaja")}</g><g class="k3">${PER(280,160,"#b06bff","Dewasa")}</g><g class="k4">${PER(355,148,"#a9b8e6","Warga emas")}<path d="M372 200V120" stroke="#c9a26b" stroke-width="4"/></g>`,
 `${shows("hidupManusia",5)}.a-hidupManusia g[class^=k]{transform-box:fill-box;transform-origin:bottom;transition:opacity .6s,transform .6s}.a-hidupManusia g[class^=k]:not([style]){}`)};

/* ===== Kitar hidup rama-rama ===== */
A.rama={cap:["Rama-rama betina bertelur di bawah daun.","Telur menetas menjadi larva (ulat). Ulat makan daun dengan banyak dan cepat membesar.","Ulat membentuk pupa (kepompong) dan berehat di dalamnya.","Rama-rama dewasa keluar dari pupa dan terbang. Kitar bermula semula!"],
 svg:SV("rama",`<path d="M20 60q180-40 360 10" stroke="#3a8a3a" stroke-width="5" fill="none"/><path d="M60 54q60-60 140-20-70 30-140 20z" fill="#3fbf5a"/>
 <g class="k0">${[0,1,2,3].map(i=>`<circle cx="${110+i*10}" cy="${66+i%2*4}" r="4" fill="#fff1b8" stroke="#c9a26b"/>`).join("")}</g>
 <g class="k1 cat"><g class="crawl">${[0,1,2,3,4].map(i=>`<circle cx="${130+i*12}" cy="140" r="9" fill="${i%2?"#7ee04a":"#5ac03a"}" stroke="#fff" stroke-width="1.5"/>`).join("")}<circle cx="190" cy="138" r="10" fill="#4aa030"/><circle cx="194" cy="135" r="2" fill="#000"/></g></g>
 <g class="k2"><path d="M290 66v14" stroke="#c9a26b" stroke-width="2"/><ellipse class="pupa fb" cx="290" cy="104" rx="14" ry="26" fill="#9a7a3a" stroke="#fff" stroke-width="2"/></g>
 <g class="k3 fly"><g class="flap fb"><path d="M0 0c-30-34-50-10-36 6 10 10 26 4 36-6zM0 0c30-34 50-10 36 6-10 10-26 4-36-6z" fill="#ff8a1f" stroke="#fff" stroke-width="2"/><path d="M0 0c-24 18-30 34-14 32 8 0 12-16 14-32zM0 0c24 18 30 34 14 32-8 0-12-16-14-32z" fill="#ffc83d" stroke="#fff" stroke-width="2"/></g><ellipse rx="4" ry="16" fill="#0c1730"/></g>`,
 `${shows("rama",4)}.a-rama .crawl{animation:cr 2s ease-in-out infinite}@keyframes cr{50%{transform:translateX(16px)}}.a-rama .pupa{animation:sw 2s ease-in-out infinite}@keyframes sw{50%{transform:rotate(6deg)}}.a-rama .fly{transform:translate(330px,180px)}.a-rama.s3 .fly{animation:fy 4s ease-in-out infinite}@keyframes fy{0%,100%{transform:translate(330px,180px)}50%{transform:translate(250px,150px)}}.a-rama .flap{animation:fp .25s infinite alternate}@keyframes fp{to{transform:scaleX(.3)}}`)};

/* ===== Kitar hidup katak ===== */
A.katak={cap:["Katak betina bertelur di dalam air. Telur katak berlendir dan berkelompok.","Telur menetas menjadi berudu. Berudu berenang dengan ekor dan bernafas dengan insang.","Berudu tumbuh kaki belakang, kemudian kaki hadapan. Ekornya semakin pendek.","Katak dewasa hidup di darat dan di air, dan bernafas dengan paru-paru."],
 svg:SV("katak",`<rect y="110" width="400" height="130" fill="#1f5fae"/><path d="M0 110q40-8 80 0t80 0 80 0 80 0 80 0" stroke="#7cc4ff" stroke-width="3" fill="none"/><ellipse cx="330" cy="112" rx="60" ry="10" fill="#3fa86a"/>
 <g class="k0">${Array.from({length:12},(_,i)=>`<circle cx="${50+(i%4)*14}" cy="${150+Math.floor(i/4)*14}" r="7" fill="rgba(255,255,255,.35)" stroke="#fff"/><circle cx="${50+(i%4)*14}" cy="${150+Math.floor(i/4)*14}" r="2.5" fill="#0c1730"/>`).join("")}</g>
 <g class="k1 swim"><ellipse cx="150" cy="170" rx="12" ry="9" fill="#2b2b44"/><path class="tail" d="M138 170q-14-8-26 0 12 8 26 0z" fill="#2b2b44"/></g>
 <g class="k2 swim2"><ellipse cx="230" cy="190" rx="14" ry="10" fill="#3a5a2a"/><path d="M216 190q-10-4-16 0 6 4 16 0z" fill="#3a5a2a"/><path d="M224 198l-6 10M236 198l6 10" stroke="#3a5a2a" stroke-width="3"/></g>
 <g class="k3 hop"><ellipse cx="330" cy="96" rx="22" ry="14" fill="#4fd06a" stroke="#fff" stroke-width="2"/><circle cx="318" cy="84" r="6" fill="#4fd06a" stroke="#fff" stroke-width="2"/><circle cx="342" cy="84" r="6" fill="#4fd06a" stroke="#fff" stroke-width="2"/><circle cx="318" cy="84" r="2.5" fill="#000"/><circle cx="342" cy="84" r="2.5" fill="#000"/><path d="M310 106l-10 6M350 106l10 6" stroke="#4fd06a" stroke-width="5"/></g>`,
 `${shows("katak",4)}.a-katak .swim{animation:sm 3s ease-in-out infinite}.a-katak .swim2{animation:sm 3.6s ease-in-out infinite}@keyframes sm{50%{transform:translateX(30px)}}.a-katak .hop{animation:hp 1.4s ease-in-out infinite}@keyframes hp{30%{transform:translateY(-22px)}60%{transform:translateY(0)}}`)};

/* ===== Keperluan tumbuhan (interaktif) ===== */
A.pokokPerlu={cap:["Tumbuhan yang mendapat cahaya, air dan udara tumbuh sihat dan hijau.","Tanpa cahaya matahari, daun menjadi kuning dan tumbuhan lemah.","Tanpa air, tumbuhan menjadi layu. Cuba tekan butang untuk ubah keadaan!"],
 svg:SV("pokokPerlu",`<rect width="400" height="240" class="sky" fill="#13306b"/><g class="sunG">${SUN(70,50,24)}</g><g class="rainG">${[150,180,210,240].map((x,i)=>`<line class="drop" style="animation-delay:${i*.2}s" x1="${x}" y1="20" x2="${x-3}" y2="30" stroke="#7cc4ff" stroke-width="3"/>`).join("")}</g>
 <path d="M150 230h100l-10-40h-80z" fill="#c97a3a" stroke="#fff" stroke-width="2"/><g class="plant"><path d="M200 190V90" class="stem" stroke-width="6"/><path d="M200 140c-40 0-56-20-56-40 30 0 56 16 56 40zM200 116c40 0 56-20 56-40-30 0-56 16-56 40zM200 96c-26-6-32-24-26-40 20 6 30 20 26 40z" class="lf" stroke="#fff" stroke-width="2"/></g>`,
 `.a-pokokPerlu .plant{transform-box:fill-box;transform-origin:bottom;transition:transform 1s}.a-pokokPerlu .stem{stroke:#3a8a3a;transition:stroke 1s}.a-pokokPerlu .lf{fill:#3fbf5a;transition:fill 1s}.a-pokokPerlu .drop{animation:fl 1s linear infinite}@keyframes fl{to{transform:translateY(130px);opacity:0}}
 .a-pokokPerlu.noL .lf{fill:#d8c84a}.a-pokokPerlu.noL .sunG{opacity:.1}.a-pokokPerlu.noL .sky{fill:#070c22}.a-pokokPerlu.noW .plant{transform:rotate(-4deg) scaleY(.82) skewX(8deg)}.a-pokokPerlu.noW .lf{fill:#8a9a4a}.a-pokokPerlu.noW .rainG{display:none}.a-pokokPerlu .sunG,.a-pokokPerlu .sky{transition:opacity 1s,fill 1s}`),
 ui:`<div class="abtn"><button data-t="noL">Cahaya: Ada</button><button data-t="noW">Air: Ada</button></div>`,
 init(box,api){const svg=box.querySelector("svg"),bs=box.querySelectorAll("[data-t]");const lab=()=>bs.forEach(b=>{const off=svg.classList.contains(b.dataset.t);b.textContent=(b.dataset.t==="noL"?"Cahaya: ":"Air: ")+(off?"Tiada":"Ada");b.classList.toggle("off",off)});
  bs.forEach(b=>b.addEventListener("click",()=>{api.pause();svg.classList.toggle(b.dataset.t);lab()}));
  api.onStep=k=>{svg.classList.toggle("noL",k===1);svg.classList.toggle("noW",k===2);lab()}}};

/* ===== Bayang-bayang (interaktif) ===== */
A.bayang={cap:["Cahaya bergerak lurus. Objek legap menghalang cahaya, jadi bayang-bayang terbentuk pada skrin.","Lampu didekatkan kepada objek: bayang-bayang menjadi lebih BESAR.","Lampu dijauhkan daripada objek: bayang-bayang menjadi lebih KECIL. Gerakkan lampu sendiri dengan gelangsar!"],
 svg:SV("bayang",`<rect x="356" y="20" width="16" height="200" fill="#a9b8e6"/>${T(364,236,"Skrin",{s:12})}<rect id="bsh" x="356" width="16" fill="#050a1e"/><path id="bcone" fill="rgba(255,210,63,.15)"/><rect x="200" y="100" width="18" height="60" rx="5" fill="#ff9a3d" stroke="#fff" stroke-width="2"/>${T(209,180,"Objek",{s:12})}<g id="blamp"><circle r="14" fill="#ffd23f"/><circle r="24" fill="rgba(255,210,63,.25)"/></g>${T(200,24,"",{s:14}).replace("<text","<text id=\"btx\"")}`),
 ui:`<label class="aslide">Kedudukan lampu <input type="range" min="20" max="170" value="60" data-k="lx"></label>`,
 init(box,api){const q=s=>box.querySelector(s),sl=q("[data-k=lx]");
  const draw=()=>{const lx=+sl.value,ly=130,ox=200,top=100,bot=160,sx=356,f=(sx-lx)/(ox-lx),y1=ly+(top-ly)*f,y2=ly+(bot-ly)*f;
   q("#blamp").setAttribute("transform",`translate(${lx},${ly})`);q("#bsh").setAttribute("y",Math.max(20,y1));q("#bsh").setAttribute("height",Math.min(220,y2)-Math.max(20,y1));
   q("#bcone").setAttribute("d",`M${lx} ${ly}L${sx} ${y1}V${y2}z`);q("#btx").textContent=`Tinggi bayang-bayang: ${Math.round((y2-y1)/6)} cm`};
  sl.addEventListener("input",()=>{api.pause();draw()});api.onStep=k=>{sl.value=[60,160,20][k];draw()};draw()}};

/* ===== Litar elektrik (interaktif) ===== */
A.litar={cap:["Litar ada sel kering, wayar, suis dan mentol.","Suis terbuka: litar tidak lengkap. Arus tidak mengalir, mentol tidak menyala.","Suis ditutup: litar lengkap! Arus elektrik mengalir dari sel kering melalui wayar ke mentol, dan mentol menyala. Tekan suis untuk cuba."],
 svg:SV("litar",`<path id="wire" d="M90 60H150M210 60H300V200H230M120 200H90V60" fill="none" stroke="#ffc83d" stroke-width="5" stroke-linejoin="round"/><path class="cur" d="M90 60H150M210 60H300V200H230M120 200H90V60" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round"/>
 <rect x="120" y="186" width="110" height="28" rx="6" fill="#3d8bff" stroke="#fff" stroke-width="2"/><rect x="230" y="193" width="8" height="14" fill="#fff"/>${T(175,205,"Sel kering",{s:12})}
 <circle cx="150" cy="60" r="6" fill="#fff"/><circle cx="210" cy="60" r="6" fill="#fff"/><line class="sw" x1="150" y1="60" x2="210" y2="60" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect class="swhit" x="140" y="20" width="80" height="60" fill="transparent" style="cursor:pointer"/>${T(180,30,"Suis (tekan!)",{s:12,c:"#ffc83d"})}
 <g transform="translate(300,130)"><circle class="glow" r="46" fill="rgba(255,210,63,.4)"/><path class="bulb" d="M-18 0a18 18 0 1 1 36 0c0 9-7 13-7 20h-22c0-7-7-11-7-20z" fill="#7a86a8" stroke="#fff" stroke-width="2"/><rect x="-11" y="22" width="22" height="10" rx="2" fill="#a9b8e6"/></g>${T(345,90,"Mentol",{s:12})}`,
 `.a-litar .sw{transform-origin:150px 60px;transform:rotate(-32deg);transition:transform .3s}.a-litar .cur,.a-litar .glow{opacity:0;transition:opacity .4s}.a-litar.on .sw{transform:none}.a-litar.on .cur{opacity:1;animation:cu .5s linear infinite}.a-litar.on .glow{opacity:1}.a-litar.on .bulb{fill:#ffd23f}@keyframes cu{to{stroke-dashoffset:-16}}`),
 init(box,api){const svg=box.querySelector("svg");box.querySelector(".swhit").addEventListener("click",()=>{api.pause();svg.classList.toggle("on")});api.onStep=k=>svg.classList.toggle("on",k===2)}};

/* ===== Menapis ===== */
A.tapis={cap:["Campuran pasir dan air dituang ke dalam corong berkertas turas.","Kertas turas mempunyai lubang yang sangat halus. Pasir tertahan di atas kertas turas.","Air yang jernih (turasan) menitis ke dalam bikar di bawah. Pasir dan air berjaya diasingkan!"],
 svg:SV("tapis",`<path d="M140 60h120l-50 70v40h-20v-40z" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="3"/><path d="M152 66h96l-48 58z" fill="#f2f6ff"/><g class="k1"><path d="M172 84h56l-28 34z" fill="#c9a26b"/>${T(300,96,"Pasir (baki)",{s:12,c:"#c9a26b"})}</g>
 <g class="k0 pour"><path d="M60 30h50v40H60z" fill="rgba(160,120,60,.8)" stroke="#fff" stroke-width="2"/><path class="stream" d="M110 40q30 0 60 34" stroke="#a07a40" stroke-width="6" fill="none" stroke-dasharray="8 6"/></g>
 <path d="M150 180v50h100v-50" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/><rect class="fill" x="153" y="228" width="94" height="0" fill="#5ab8ff"/><g class="k2">${[0,1].map(i=>`<circle class="drip" style="animation-delay:${i*.5}s" cx="200" cy="174" r="4" fill="#7cc4ff"/>`).join("")}${T(300,220,"Air jernih",{s:12,c:"#7cc4ff"})}</g>`,
 `${shows("tapis",3)}.a-tapis .stream{animation:st .5s linear infinite}@keyframes st{to{stroke-dashoffset:-14}}.a-tapis .drip{animation:dp 1s linear infinite}@keyframes dp{to{transform:translateY(40px);opacity:0}}.a-tapis .fill{transition:all 4s}.a-tapis.s2 .fill{y:198px;height:30px}`)};

/* ===== Mengayak dan magnet ===== */
A.ayakMagnet={cap:["Mengayak: campuran tepung dan kacang dimasukkan ke dalam ayak.","Ayak digoncang. Tepung yang halus jatuh melalui lubang, kacang yang besar tertinggal.","Magnet: magnet ditarik di atas campuran pasir dan klip kertas. Klip kertas besi melekat pada magnet!"],
 svg:SV("ayakMagnet",`<g class="sieve"><ellipse cx="110" cy="70" rx="80" ry="16" fill="none" stroke="#fff" stroke-width="4"/><path d="M30 70v22a80 16 0 0 0 160 0V70" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<circle cx="${70+i*20}" cy="${66+i%2*6}" r="7" fill="#9a6532"/>`).join("")}</g>
 <g class="k1">${Array.from({length:10},(_,i)=>`<circle class="fl" style="animation-delay:${i*.15}s" cx="${50+i*14}" cy="104" r="3" fill="#f2e6cc"/>`).join("")}</g><path d="M40 200h140" stroke="#f2e6cc" stroke-width="10"/>${T(110,226,"Tepung",{s:12})}
 <line x1="210" y1="20" x2="210" y2="220" stroke="rgba(255,255,255,.2)" stroke-width="2"/>
 <path d="M230 200h140" stroke="#c9a26b" stroke-width="12"/>${[0,1,2].map(i=>`<g class="clip c${i}"><rect x="${250+i*40}" y="190" width="20" height="5" rx="2" fill="#d8e2f5" transform="rotate(20 ${260+i*40} 192)"/></g>`).join("")}
 <g class="k2 mag"><path d="M270 60v30a30 30 0 0 0 60 0V60h-18v30a12 12 0 0 1-24 0V60z" fill="#ff4f6d" stroke="#fff" stroke-width="2"/><rect x="270" y="60" width="18" height="12" fill="#d8e2f5"/><rect x="312" y="60" width="18" height="12" fill="#d8e2f5"/></g>${T(300,226,"Pasir + klip kertas",{s:12})}`,
 `${shows("ayakMagnet",3)}.a-ayakMagnet.s1 .sieve{animation:sh .25s infinite alternate}@keyframes sh{to{transform:translateX(8px)}}.a-ayakMagnet .fl{animation:fa 1.2s linear infinite}@keyframes fa{to{transform:translateY(90px);opacity:0}}.a-ayakMagnet .mag{animation:mg 4s ease-in-out infinite}@keyframes mg{0%,100%{transform:translate(-40px,0)}50%{transform:translate(40px,60px)}}.a-ayakMagnet.s2 .clip{animation:cl 4s ease-in-out infinite}.a-ayakMagnet.s2 .c1{animation-delay:.3s}.a-ayakMagnet.s2 .c2{animation-delay:.6s}@keyframes cl{0%,40%{transform:none}55%,100%{transform:translateY(-82px)}}`)};

/* ===== Air mengalir dan bentuk bekas ===== */
A.airMengalir={cap:["Air hujan turun di atas bukit.","Air mengalir dari tempat TINGGI ke tempat RENDAH, membentuk sungai menuju ke laut.","Air tiada bentuk tetap. Air mengambil bentuk bekasnya: bulat dalam mangkuk, segi empat dalam kotak."],
 svg:SV("airMengalir",`<path d="M0 130L90 40l90 90z" fill="#3a6b4a"/><path d="M0 240V170q120-30 240 0V240z" fill="#2b5a3a"/><g class="k0">${[50,80,110].map((x,i)=>`<line class="drop" style="animation-delay:${i*.3}s" x1="${x}" y1="0" x2="${x-3}" y2="10" stroke="#7cc4ff" stroke-width="3"/>`).join("")}</g>
 <path class="k1 riv" d="M90 50q10 40 50 70t100 60" stroke="#5ab8ff" stroke-width="8" fill="none" stroke-dasharray="12 8" stroke-linecap="round"/><g class="k1">${T(150,80,"Tinggi → rendah",{s:13,c:"#7cc4ff"})}</g>
 <g class="k2"><path d="M270 150a40 30 0 0 0 80 0z" fill="#5ab8ff" stroke="#fff" stroke-width="3"/><rect x="290" y="186" width="70" height="44" fill="#5ab8ff" stroke="#fff" stroke-width="3"/>${T(310,140,"Mangkuk",{s:12})}</g>`,
 `${shows("airMengalir",3)}.a-airMengalir .drop{animation:fl 1s linear infinite}@keyframes fl{to{transform:translateY(60px);opacity:0}}.a-airMengalir .riv{animation:rv .8s linear infinite}@keyframes rv{to{stroke-dashoffset:-20}}`)};

/* ===== Udara dan angin ===== */
A.angin={cap:["Udara ada di sekeliling kita walaupun tidak nampak. Belon menjadi besar apabila diisi udara.","Udara yang bergerak dipanggil angin. Angin memusingkan kincir angin.","Angin menerbangkan layang-layang dan mengeringkan kain di ampaian."],
 svg:SV("angin",`<g class="k0"><g class="bal fb"><ellipse cx="70" cy="110" rx="34" ry="42" fill="#ff4f6d" stroke="#fff" stroke-width="2"/><path d="M70 152l-6 8h12z" fill="#ff4f6d"/></g><path d="M70 160v60" stroke="#fff" stroke-width="2"/></g>
 <g class="k1">${[0,1,2].map(i=>`<path class="wind" style="animation-delay:${i*.4}s" d="M120 ${60+i*40}q30-10 60 0t60 0" stroke="#d8ecff" stroke-width="3" fill="none" stroke-dasharray="20 14"/>`).join("")}<path d="M300 230V120" stroke="#fff" stroke-width="5"/><g class="mill" style="transform-origin:300px 120px">${[0,90,180,270].map(a=>`<path d="M300 120l-8-48h16z" fill="#ffc83d" transform="rotate(${a} 300 120)"/>`).join("")}</g><circle cx="300" cy="120" r="6" fill="#fff"/></g>
 <g class="k2 kite"><path d="M360 20l20 26-20 30-20-30z" fill="#2ee59d" stroke="#fff" stroke-width="2"/><path d="M360 76q-20 40-60 80" stroke="#fff" stroke-width="1.5" fill="none"/></g>`,
 `${shows("angin",3)}.a-angin .bal{animation:bl 2.4s ease-in-out infinite}@keyframes bl{0%{transform:scale(.4)}60%,100%{transform:scale(1)}}.a-angin .wind{animation:wd 1.2s linear infinite}@keyframes wd{to{stroke-dashoffset:-34}}.a-angin .mill{animation:rot 1.6s linear infinite}@keyframes rot{to{transform:rotate(360deg)}}.a-angin .kite{animation:kt 2s ease-in-out infinite}@keyframes kt{50%{transform:translate(-8px,6px) rotate(-6deg)}}`)};

/* ===== Gigi ===== */
const TOOTH=(x,y,w,h,cls)=>`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)/3}" fill="#fff" stroke="#7cc4ff" stroke-width="2"/>`;
A.gigi={cap:["Gigi kacip di hadapan: tajam dan rata, untuk MEMOTONG makanan. Contoh: menggigit epal.","Gigi taring: runcing, untuk MENGOYAK makanan. Contoh: mengoyak daging.","Gigi geraham kecil dan geraham: lebar dan berbonggol, untuk MENGUNYAH dan MENGHANCURKAN makanan."],
 svg:SV("gigi",`<path d="M60 200c0-110 60-170 140-170s140 60 140 170" fill="none" stroke="#ff8a9a" stroke-width="44" stroke-linecap="round"/>
 ${TOOTH(170,20,24,32,"t0")}${TOOTH(206,20,24,32,"t0")}${TOOTH(136,34,24,32,"t1")}${TOOTH(240,34,24,32,"t1")}${TOOTH(106,58,28,32,"t2")}${TOOTH(266,58,28,32,"t2")}${TOOTH(84,94,34,32,"t2")}${TOOTH(282,94,34,32,"t2")}${TOOTH(66,134,42,38,"t2")}${TOOTH(292,134,42,38,"t2")}${TOOTH(58,178,44,36,"t2")}${TOOTH(298,178,44,36,"t2")}
 <g class="k0">${T(200,110,"MEMOTONG",{s:18,c:"#ffc83d"})}<g class="apple"><circle cx="200" cy="160" r="26" fill="#ff4f4f"/><path class="bite" d="M186 136a14 14 0 0 0 28 0z" fill="#0b1240"/></g></g><g class="k1">${T(200,110,"MENGOYAK",{s:18,c:"#ffc83d"})}</g><g class="k2">${T(200,110,"MENGUNYAH",{s:18,c:"#ffc83d"})}<g class="crumb">${[0,1,2,3,4].map(i=>`<circle cx="${180+i*10}" cy="${160+i%2*8}" r="4" fill="#e0b060"/>`).join("")}</g></g>`,
 `.a-gigi [class^=k]{opacity:0;transition:opacity .4s}.a-gigi.s0:not(.s1) .k0,.a-gigi.s1:not(.s2) .k1,.a-gigi.s2 .k2{opacity:1}.a-gigi rect{transition:fill .4s}.a-gigi.s0:not(.s1) .t0,.a-gigi.s1:not(.s2) .t1,.a-gigi.s2 .t2{fill:#ffc83d;animation:ch .5s ease-in-out infinite alternate}@keyframes ch{to{transform:translateY(4px)}}.a-gigi .crumb{animation:cm .6s infinite alternate}@keyframes cm{to{transform:translateY(3px)}}`)};

/* ===== Sistem pencernaan ===== */
A.cerna={cap:["Mulut: makanan dikunyah oleh gigi dan dicampur dengan air liur.","Esofagus: makanan ditolak turun ke perut.","Perut: makanan dicampur dengan jus pencernaan dan dihancurkan.","Usus kecil: makanan dicerna sepenuhnya dan diserap ke dalam darah.","Usus besar: air diserap semula. Sisa makanan disingkirkan melalui dubur."],
 svg:SV("cerna",`<path d="M150 20c-40 0-60 30-60 60v40c0 30 10 60 10 90v30h100v-30c0-30 10-60 10-90V80c0-30-20-60-60-60z" fill="rgba(255,200,160,.1)" stroke="rgba(255,255,255,.3)" stroke-width="2"/>
 <ellipse class="o0" cx="150" cy="44" rx="18" ry="8" fill="#ff8a9a"/><path class="o1" d="M150 52V118" stroke="#ff8a9a" stroke-width="8"/><path class="o2" d="M150 118c30-6 50 8 44 30-6 20-40 22-56 10" fill="#ff6f8a"/><path class="o4" d="M112 182h76v50h-76z" fill="none" stroke="#c78a50" stroke-width="12"/><path class="o3" d="M126 194c20 0 30 10 50 0M126 208c20 10 30-6 50 4M126 222c20 0 30 8 50 0" fill="none" stroke="#ffb27a" stroke-width="7" stroke-linecap="round"/>
 <path id="cp" d="M150 44V118c20 4 34 14 30 28-6 16-30 20-40 30 10 10 30 10 36 18-20 4-36 10-50 14 20 6 30 6 50 10-26 6-50 8-62 14V236" fill="none"/>
 <circle r="7" fill="#e0b060" stroke="#fff" stroke-width="2"><animateMotion dur="7s" repeatCount="indefinite" keyPoints="0;0.08;0.3;0.48;0.8;1" keyTimes="0;0.15;0.35;0.55;0.8;1" calcMode="linear"><mpath href="#cp"/></animateMotion></circle>
 ${["Mulut","Esofagus","Perut","Usus kecil","Usus besar"].map((n,i)=>`<g class="lb l${i}">${T(300,[48,90,140,200,226][i],n,{s:16,c:"#ffc83d",a:"start"}).replace('x="300"','x="250"')}</g>`).join("")}`,
 `.a-cerna .lb{opacity:.25;transition:opacity .4s}.a-cerna.s0:not(.s1) .l0,.a-cerna.s1:not(.s2) .l1,.a-cerna.s2:not(.s3) .l2,.a-cerna.s3:not(.s4) .l3,.a-cerna.s4 .l4{opacity:1}.a-cerna [class^=o]{transition:filter .4s}.a-cerna.s0:not(.s1) .o0,.a-cerna.s1:not(.s2) .o1,.a-cerna.s2:not(.s3) .o2,.a-cerna.s3:not(.s4) .o3,.a-cerna.s4 .o4{filter:drop-shadow(0 0 8px #ffc83d) brightness(1.3)}`)};

/* ===== Rantai makanan ===== */
const RM=[["Rumput","#3fbf5a"],["Belalang","#9be15d"],["Katak","#4fd06a"],["Ular","#e0a96d"],["Helang","#c9a26b"]];
A.rantai={cap:["Rumput menghasilkan makanan sendiri dengan cahaya matahari. Ia ialah pengeluar.","Belalang (herbivor) memakan rumput.","Katak memakan belalang.","Ular memakan katak.","Helang memakan ular. Helang ialah pemangsa teratas dalam rantai makanan ini. Anak panah bermaksud 'dimakan oleh'."],
 svg:SV("rantai",RM.map(([n,c],i)=>`<g class="k${i}"><circle cx="${45+i*78}" cy="110" r="30" fill="${c}" stroke="#fff" stroke-width="3"/>${T(45+i*78,160,n,{s:13})}${i?ARR(45+(i-1)*78+32,110,45+i*78-34,110,"#ffc83d"):""}</g>`).join("")+SUN(40,40,16)+T(200,215,"→ bermaksud 'dimakan oleh'",{s:13,c:"#a9b8e6"}),
 `${shows("rantai",5)}.a-rantai circle{transform-box:fill-box;transform-origin:center}`)};

/* ===== Keratan batang ===== */
A.keratan={cap:["Sebatang keratan batang (contoh: bunga raya atau ubi kayu) dipotong dari pokok induk.","Keratan ditanam di dalam tanah lembap dan disiram.","Akar baharu tumbuh dari bahagian bawah keratan.","Pucuk dan daun baharu tumbuh. Sebatang pokok baharu terbentuk tanpa biji benih!"],
 svg:SV("keratan",`<rect y="150" width="400" height="90" fill="#6b4320"/><path d="M200 70v110" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><g class="k1">${[0,1,2].map(i=>`<circle class="dr" style="animation-delay:${i*.4}s" cx="${180+i*20}" cy="40" r="4" fill="#5ab8ff"/>`).join("")}</g>
 <path class="k2 root" d="M200 180c-10 14-24 18-30 30M200 180c10 14 24 18 30 30M200 180v36" stroke="#f2e6cc" stroke-width="4" fill="none" stroke-linecap="round"/>
 <g class="k3 leaf"><path d="M200 90c-30 0-40-20-40-34 26 0 40 16 40 34zM200 78c30 0 40-20 40-34-26 0-40 16-40 34z" fill="#3fbf5a" stroke="#fff" stroke-width="2"/></g>`,
 `${shows("keratan",4)}.a-keratan .dr{animation:dd 1.2s infinite}@keyframes dd{to{transform:translateY(100px);opacity:0}}.a-keratan .root{stroke-dasharray:120;stroke-dashoffset:120}.a-keratan.s2 .root{animation:dr 2s forwards}@keyframes dr{to{stroke-dashoffset:0}}.a-keratan .leaf{transform-origin:200px 90px;transform:scale(0);transition:transform 1.6s,opacity .6s}.a-keratan.s3 .leaf{transform:scale(1)}`)};

/* ===== Isi padu kubus ===== */
A.kubusIsi={cap:["Ini sebuah kotak kosong. Berapa banyak kubus 1 cm boleh diisi?","Lapisan pertama: 3 baris × 2 lajur = 6 kubus.","Lapisan kedua: 6 kubus lagi. Jumlah 6 + 6 = 12 kubus.","Isi padu kotak = 3 × 2 × 2 = 12 cm³ (sentimeter padu)."],
 svg:(()=>{const u=36,dx=20,dy=16,ox=120,oy=200;let c="";const cube=(x,y,k)=>`<g class="cb ${k}"><path d="M${x} ${y}h${u}v${u}h-${u}z" fill="#ffc83d" stroke="#5a3a00" stroke-width="1.5"/><path d="M${x} ${y}l${dx} -${dy}h${u}l-${dx} ${dy}z" fill="#ffe08a" stroke="#5a3a00" stroke-width="1.5"/><path d="M${x+u} ${y}l${dx} -${dy}v${u}l-${dx} ${dy}z" fill="#d9a200" stroke="#5a3a00" stroke-width="1.5"/></g>`;
  for(let z=0;z<2;z++)for(let h=0;h<2;h++)for(let x=0;x<3;x++)c+=cube(ox+x*u+(1-z)*dx,oy-(h+1)*u-(1-z)*dy,h?"k2":"k1");
  return SV("kubusIsi",`<path d="M${ox} ${oy}h${3*u}l${2*dx} -${2*dy}V${oy-2*u-2*dy}M${ox} ${oy}v-${2*u}l${2*dx} -${2*dy}h${3*u}M${ox} ${oy-2*u}h${3*u}l${2*dx} -${2*dy}M${ox+3*u} ${oy}v-${2*u}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>${c}<g class="k3">${T(330,110,"12 cm³",{s:26,c:"#ffc83d"})}</g>${T(180,228,"3 cm × 2 cm × 2 cm",{s:13,c:"#a9b8e6"})}`,`${shows("kubusIsi",4)}.a-kubusIsi .cb{transition:opacity .5s,transform .6s}.a-kubusIsi .k1,.a-kubusIsi .k2{transform:translateY(-40px)}.a-kubusIsi.s1 .k1,.a-kubusIsi.s2 .k2{transform:none}`)})()};

/* ===== Terapung dan tenggelam ===== */
const OBJ=[["Gabus","#e0b060",1],["Batu","#8a8a9a",0],["Kayu","#b8702e",1],["Paku","#c9d2e6",0]];
A.apung={cap:["Kita jatuhkan beberapa objek ke dalam air.","Gabus dan kayu TERAPUNG kerana kurang tumpat daripada air.","Batu dan paku TENGGELAM kerana lebih tumpat daripada air. Saiz tidak menentukan, ketumpatan yang menentukan!"],
 svg:SV("apung",`<path d="M40 40v180h320V40" fill="none" stroke="#fff" stroke-width="4"/><rect x="42" y="90" width="316" height="128" fill="rgba(61,139,255,.45)"/><path d="M42 90q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 36 0" stroke="#7cc4ff" stroke-width="3" fill="none"/>
 ${OBJ.map(([n,c,f],i)=>`<g class="ob o${i} ${f?"fl":"sk"}"><rect x="${70+i*75}" y="10" width="${n==="Paku"?10:36}" height="${n==="Paku"?34:24}" rx="5" fill="${c}" stroke="#fff" stroke-width="2"/>${T(88+i*75,6,n,{s:12})}</g>`).join("")}`,
 `.a-apung .ob{transition:transform 1.8s cubic-bezier(.3,1.3,.5,1)}.a-apung.s1 .fl{transform:translateY(72px)}.a-apung.s2 .sk{transform:translateY(178px)}.a-apung.s2 .o3{transform:translateY(168px)}.a-apung.s1 .fl rect{animation:bob 2s ease-in-out infinite 1.8s}@keyframes bob{50%{transform:translateY(4px)}}`)};

/* ===== Cecair berlapis ===== */
A.lapisCecair={cap:["Madu dituang ke dalam silinder. Madu paling tumpat, jadi ia berada di bawah.","Air dituang. Air kurang tumpat daripada madu, jadi ia berada di atas madu.","Minyak masak dituang. Minyak paling kurang tumpat, jadi ia terapung di lapisan paling atas!"],
 svg:SV("lapisCecair",`<path d="M150 30v190a10 10 0 0 0 10 10h80a10 10 0 0 0 10-10V30" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="4"/>
 <rect class="k0 l" x="153" y="170" width="94" height="57" fill="#e8a020"/><rect class="k1 l" x="153" y="115" width="94" height="55" fill="#3d8bff"/><rect class="k2 l" x="153" y="70" width="94" height="45" fill="#ffe27a"/>
 <g class="k0">${T(270,205,"Madu",{a:"start",c:"#e8a020"})}</g><g class="k1">${T(270,148,"Air",{a:"start",c:"#7cc4ff"})}</g><g class="k2">${T(270,98,"Minyak",{a:"start",c:"#ffe27a"})}</g>`,
 `${shows("lapisCecair",3)}.a-lapisCecair .l{transform-box:fill-box;transform-origin:bottom;transform:scaleY(0);transition:transform 1.4s,opacity .2s}.a-lapisCecair.s0 .k0.l,.a-lapisCecair.s1 .k1.l,.a-lapisCecair.s2 .k2.l{transform:none}`)};

/* ===== Kertas litmus (interaktif) ===== */
A.litmus={cap:["Kita uji tiga bahan dengan kertas litmus biru dan merah.","Jus limau (ASID): litmus biru bertukar MERAH. Litmus merah kekal merah.","Air sabun (ALKALI): litmus merah bertukar BIRU. Litmus biru kekal biru.","Air suling (NEUTRAL): kedua-dua kertas litmus tidak berubah warna."],
 svg:SV("litmus",[["Jus limau","#ffe27a","r","r"],["Air sabun","#e6ecfb","b","b"],["Air suling","#a9d8ff","b","r"]].map(([n,c,ab,am],i)=>{const x=40+i*120;return `<path d="M${x} 120v90a8 8 0 0 0 8 8h64a8 8 0 0 0 8-8V120" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/><rect x="${x+3}" y="160" width="74" height="55" fill="${c}" opacity=".7"/>${T(x+40,236,n,{s:12})}
 <g class="st d${i+1}"><rect x="${x+14}" y="40" width="16" height="90" rx="3" class="lb ${ab==="r"?"toR":""}" fill="#3d8bff" stroke="#fff"/><rect x="${x+50}" y="40" width="16" height="90" rx="3" class="lm ${am==="b"?"toB":""}" fill="#ff4f6d" stroke="#fff"/></g>`}).join("")+T(200,22,"Biru · Merah",{s:12,c:"#a9b8e6"}),
 `.a-litmus .st{transition:transform .8s}.a-litmus.s1 .d1,.a-litmus.s2 .d2,.a-litmus.s3 .d3{transform:translateY(70px)}.a-litmus .lb,.a-litmus .lm{transition:fill 1s .8s}.a-litmus.s1 .d1 .toR{fill:#ff4f6d}.a-litmus.s2 .d2 .toB{fill:#3d8bff}`)};

/* ===== Sistem Suria ===== */
const PL=[["Utarid",6,"#b8b8b8",4],["Zuhrah",8,"#e8c27a",7],["Bumi",8,"#3d8bff",10],["Marikh",7,"#ff6a3d",15],["Musytari",15,"#e0a96d",26],["Zuhal",12,"#e8d08a",34],["Uranus",10,"#8fe3f0",46],["Neptun",10,"#3d5bff",60]];
A.suriaOrbit={cap:["Matahari berada di pusat Sistem Suria. Matahari ialah bintang.","Empat planet dalam: Utarid, Zuhrah, Bumi dan Marikh beredar dekat dengan Matahari.","Empat planet luar: Musytari, Zuhal, Uranus dan Neptun. Musytari paling besar!","Semua planet beredar mengelilingi Matahari mengikut orbit masing-masing. Planet yang jauh mengambil masa lebih lama."],
 svg:SV("suriaOrbit",`<g transform="translate(200,118)">${PL.map(([n,r,c,t],i)=>{const R=26+i*12.5;return `<g class="${i<4?"k1":"k2"}"><ellipse rx="${R*1.55}" ry="${R*.62}" fill="none" stroke="rgba(255,255,255,.18)"/><g class="pl" data-rx="${R*1.55}" data-ry="${R*.62}" data-t="${t}" data-p="${i*0.8}"><circle r="${r*.75}" fill="${c}"/>${i===5?`<ellipse rx="${r*1.3}" ry="3" fill="none" stroke="#e8d08a" stroke-width="2"/>`:""}${i===2?`<circle r="${r*.75+4}" fill="none" stroke="#7cf0c0" stroke-width="2" class="k3"/>`:""}</g></g>`}).join("")}<circle r="28" fill="rgba(255,200,61,.25)"/><circle r="20" fill="#ffc83d"/></g>${T(200,234,"Utarid · Zuhrah · Bumi · Marikh · Musytari · Zuhal · Uranus · Neptun",{s:11,c:"#a9b8e6"})}`,shows("suriaOrbit",4)),
 init(box){const P=[...box.querySelectorAll(".pl")],t0=performance.now();const tick=now=>{if(!document.body.contains(box))return;const s=(now-t0)/1000;P.forEach(p=>{const a=+p.dataset.p+s/ +p.dataset.t*Math.PI*2;p.setAttribute("transform",`translate(${(Math.cos(a)*p.dataset.rx).toFixed(1)},${(Math.sin(a)*p.dataset.ry).toFixed(1)})`)});requestAnimationFrame(tick)};requestAnimationFrame(tick)}};

/* ===== Takal ===== */
const TKL=(mov)=>`<rect x="40" y="10" width="320" height="12" fill="#a9b8e6"/>${mov?`<path d="M150 22V170" stroke="#ffc83d" stroke-width="4"/><g class="ld"><circle cx="180" cy="170" r="30" fill="#7cc4ff" stroke="#fff" stroke-width="3"/><circle cx="180" cy="170" r="5" fill="#0c1730"/><path d="M180 200v8" stroke="#fff" stroke-width="4"/><rect x="155" y="208" width="50" height="26" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>${T(180,226,"Beban",{s:11})}<path class="rope" d="M210 170V22" stroke="#ffc83d" stroke-width="4"/></g><g class="hand"><path d="M210 22v-0" stroke="#ffc83d" stroke-width="4"/>${ARR(232,120,232,60,"#2ee59d")}${T(250,96,"Daya kecil",{s:12,c:"#2ee59d",a:"start"})}</g>`
 :`<path d="M200 22v22" stroke="#fff" stroke-width="4"/><circle class="wh fb" cx="200" cy="70" r="28" fill="#7cc4ff" stroke="#fff" stroke-width="3"/><circle cx="200" cy="70" r="5" fill="#0c1730"/><g class="ld"><path d="M172 70V160" stroke="#ffc83d" stroke-width="4"/><rect x="150" y="160" width="44" height="34" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>${T(172,182,"Beban",{s:11})}</g><g class="pull"><path d="M228 70V150" stroke="#ffc83d" stroke-width="4"/>${ARR(250,110,250,170,"#2ee59d")}${T(262,150,"Tarik ke bawah",{s:12,c:"#2ee59d",a:"start"})}</g>`}`;
A.takal1={cap:["Takal tetap dipasang pada satu tempat, contohnya di puncak tiang bendera.","Apabila tali ditarik ke BAWAH, beban naik ke ATAS. Takal tetap menukar arah daya, jadi kerja lebih mudah."],
 svg:SV("takal1",TKL(false),`.a-takal1.s1 .ld{animation:ul 3s ease-in-out infinite}.a-takal1.s1 .pull{animation:pd 3s ease-in-out infinite}.a-takal1.s1 .wh{animation:sp 3s linear infinite}@keyframes ul{50%{transform:translateY(-60px)}}@keyframes pd{50%{transform:translateY(40px)}}@keyframes sp{to{transform:rotate(360deg)}}`)};
A.takal2={cap:["Takal boleh gerak bergerak bersama beban.","Beban disokong oleh dua bahagian tali, jadi daya yang diperlukan untuk mengangkat beban lebih KECIL."],
 svg:SV("takal2",TKL(true),`.a-takal2.s1 .ld{animation:ul 3s ease-in-out infinite}@keyframes ul{50%{transform:translateY(-50px)}}`)};

/* ===== Pemadanan tajuk nota → animasi ===== */
window.ANOTE={"Tiga keadaan jirim":"zarah","Teori kinetik":"zarah","Perubahan keadaan":"zarah","Kitar air":"kitarAir","Sumber air":"kitarAir","Pantulan":"pantulan","Penyebaran dan penyerakan":"prisma","Pembakaran":"api","Fotosintesis":"fotosintesis","Pendebungaan":"debunga","Biji benih dan percambahan":"cambah","Bercambah":"cambah","Struktur Bumi":"lapisan","Kitar oksigen dan karbon dioksida":"kitarO2","Peringkat hidup":"hidupManusia","Kitar hidup rama-rama":"rama","Kitar hidup katak":"katak","Keperluan tumbuhan":"pokokPerlu","Bayang-bayang":"bayang","Litar lengkap":"litar","Menapis":"tapis","Mengayak dan magnet":"ayakMagnet","Sifat air":"airMengalir","Udara":"angin","Jenis dan fungsi gigi":"gigi","Sistem pencernaan":"cerna","Pemangsa dan mangsa":"rantai","Keratan batang dan daun":"keratan","Isi padu pepejal":"kubusIsi","Terapung dan tenggelam":"apung","Ketumpatan":"apung","Cecair berlapis":"lapisCecair","Asid":"litmus","Sistem Suria":"suriaOrbit","Urutan planet":"suriaOrbit","Takal tetap":"takal1","Takal boleh gerak":"takal2"};

/* ===== Pemain animasi ===== */
window.animMount=function(host,name,opt){const D=A[name];if(!D||!host)return;opt=opt||{};const n=D.cap.length;
 host.innerHTML=`<div class="anim"><div class="ahead"><span class="abadge">ANIMASI</span><span class="adots">${D.cap.map((_,i)=>`<i data-i="${i}"></i>`).join("")}</span></div><div class="asvg">${D.svg}</div>${D.ui||""}<p class="acap" aria-live="polite"></p>
 <div class="actl"><button type="button" data-a="prev" aria-label="Langkah sebelum">«</button><button type="button" data-a="play" aria-label="Main atau jeda">❚❚</button><button type="button" data-a="next" aria-label="Langkah seterusnya">»</button><button type="button" data-a="re" aria-label="Ulang dari awal">↺</button><button type="button" class="spk" data-a="say"><span aria-hidden="true">🔊</span> <span class="spl">Dengar</span></button></div></div>`;
 const box=host.querySelector(".anim"),svg=box.querySelector("svg"),cap=box.querySelector(".acap"),pb=box.querySelector("[data-a=play]");let k=0,playing=!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),tm=null;
 const api={go(i,quiet){k=Math.max(0,Math.min(n-1,i));for(let j=0;j<n;j++)svg.classList.toggle("s"+j,j<=k);cap.innerHTML=`<b>Langkah ${k+1}/${n}.</b> ${D.cap[k]}`;box.querySelectorAll(".adots i").forEach((d,j)=>d.classList.toggle("on",j<=k));if(!quiet&&api.onStep)api.onStep(k);sched()},
  pause(){playing=false;pb.textContent="▶";pb.classList.remove("on");clearTimeout(tm)},play(){playing=true;pb.textContent="❚❚";if(k>=n-1)api.go(0);else sched()},onStep:null};
 function sched(){clearTimeout(tm);if(!playing)return;tm=setTimeout(()=>{if(!document.body.contains(box))return;if(k<n-1)api.go(k+1);else api.pause()},Math.max(3600,D.cap[k].length*60))}
 box.querySelector(".actl").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=b.dataset.a;
  if(a==="prev"){api.pause();api.go(k-1)}else if(a==="next"){api.pause();api.go(k+1)}else if(a==="re"){playing=true;pb.textContent="❚❚";api.go(0)}else if(a==="play"){playing?api.pause():api.play()}
  else if(a==="say"){api.pause();if(window.sayMs)window.sayMs(D.cap[k],b)}});
 box.querySelectorAll(".adots i").forEach(d=>d.addEventListener("click",()=>{api.pause();api.go(+d.dataset.i)}));
 if(D.init)D.init(box,api);api.go(0);if(!playing)api.pause();return api};
})();
