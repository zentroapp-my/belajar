/* Rajah SVG untuk Sains T1 Quest. Setiap fungsi terima senarai label (nama penuh atau huruf). */
(function(){
const T=(x,y,s,a)=>`<text x="${x}" y="${y}" fill="#fff" font-family="Nunito,sans-serif" font-weight="800" font-size="14" text-anchor="${a||"middle"}">${String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</text>`;
const L=(x1,y1,x2,y2,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#cfe0ff" stroke-width="1.6"${d?' stroke-dasharray="5 4"':""}/>`;
const S=(w,h,body,x0=0)=>`<svg viewBox="${x0} 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const F={};

/* Sel tumbuhan: [nukleus, kloroplas, vakuol, dinding sel] */
F.selTumbuhan=l=>S(480,210,`
<rect x="90" y="20" width="180" height="170" rx="10" fill="#1f6b3a" stroke="#9be7a8" stroke-width="7"/>
<rect x="98" y="28" width="164" height="154" rx="6" fill="#2b8a4c" stroke="#e8fff0" stroke-width="1.5"/>
<rect x="140" y="55" width="95" height="105" rx="16" fill="#8fd3ff" opacity=".55"/>
<circle cx="120" cy="60" r="16" fill="#7b3cff" stroke="#fff" stroke-width="2"/>
${[[118,150],[150,172],[245,48],[250,120],[200,40]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="11" ry="6" fill="#3fdc5a" stroke="#0b3" stroke-width="1"/>`).join("")}
${L(104,60,40,40)}${T(36,44,l[0],"end")}
${L(112,150,40,150)}${T(36,154,l[1],"end")}
${L(200,110,300,95)}${T(304,99,l[2],"start")}
${L(270,170,300,180)}${T(304,184,l[3],"start")}`,-70);

/* Sel haiwan: [nukleus, membran sel, sitoplasma, mitokondria] */
F.selHaiwan=l=>S(480,200,`
<path d="M100 100c0-55 50-80 90-75s85 30 80 80-40 80-95 78-75-28-75-83z" fill="#e0789a" stroke="#ffd1e0" stroke-width="3"/>
<circle cx="180" cy="100" r="22" fill="#7b3cff" stroke="#fff" stroke-width="2"/>
<ellipse cx="135" cy="140" rx="14" ry="7" fill="#ff9a3d"/><ellipse cx="225" cy="70" rx="13" ry="7" fill="#ff9a3d"/>
${L(180,100,60,40)}${T(56,44,l[0],"end")}
${L(104,120,60,160)}${T(56,164,l[1],"end")}
${L(230,130,300,150)}${T(304,154,l[2],"start")}
${L(225,70,300,45)}${T(304,49,l[3],"start")}`,-60);

/* Bunga: [anter, stigma, ovari, kelopak] */
F.bunga=l=>S(400,230,`
<path d="M180 200V150" stroke="#3fbf4a" stroke-width="8"/>
<path d="M120 150c10-50 40-80 60-80s50 30 60 80z" fill="#ff6fb5" stroke="#fff" stroke-width="2"/>
<ellipse cx="180" cy="140" rx="16" ry="14" fill="#ffd23f" stroke="#fff" stroke-width="2"/>
<path d="M180 126V72" stroke="#9be15d" stroke-width="5"/><ellipse cx="180" cy="68" rx="9" ry="6" fill="#9be15d"/>
<path d="M150 135L140 70M210 135L220 70" stroke="#fff" stroke-width="2.5"/>
<ellipse cx="140" cy="66" rx="9" ry="6" fill="#ffb020" stroke="#fff"/><ellipse cx="220" cy="66" rx="9" ry="6" fill="#ffb020" stroke="#fff"/>
${L(131,66,60,40)}${T(56,44,l[0],"end")}
${L(189,68,290,40)}${T(294,44,l[1],"start")}
${L(196,140,290,150)}${T(294,154,l[2],"start")}
${L(128,140,60,160)}${T(56,164,l[3],"end")}`,-30);

/* Susunan zarah: [pepejal, cecair, gas] */
F.zarah=l=>{const box=(x,pts,lab)=>`<rect x="${x}" y="30" width="100" height="110" rx="8" fill="rgba(255,255,255,.06)" stroke="#cfe0ff" stroke-width="2"/>${pts.map(([a,b])=>`<circle cx="${x+a}" cy="${30+b}" r="8" fill="#7cc4ff" stroke="#fff"/>`).join("")}${T(x+50,165,lab)}`;
 const solid=[];for(let r=0;r<5;r++)for(let c=0;c<5;c++)solid.push([18+c*16,26+r*17]);
 return S(380,180,box(15,solid,l[0])+box(140,[[15,95],[32,92],[50,96],[68,93],[85,95],[22,77],[40,74],[58,78],[77,76],[30,59],[48,58],[66,60]],l[1])+box(265,[[20,25],[75,20],[50,55],[18,85],[80,75],[45,95]],l[2]))};

/* Graf pemanasan naftalena (takat lebur 80°C) */
F.grafLebur=()=>S(380,230,`
${L(60,190,360,190)}${L(60,190,60,8)}
${T(210,222,"Masa (minit)")}<text x="18" y="105" fill="#fff" font-family="Nunito" font-weight="800" font-size="14" text-anchor="middle" transform="rotate(-90 18 105)">Suhu (°C)</text>
${[0,4,8,12].map((m,i)=>T(60+i*90,208,m)).join("")}
${[[40,170],[80,90],[120,10]].map(([v,y])=>T(52,y+5,v,"end")).join("")}
${L(60,90,150,90,1)}${L(150,190,150,90,1)}${L(240,190,240,90,1)}
<polyline points="60,170 150,90 240,90 330,40" fill="none" stroke="#ffc83d" stroke-width="4" stroke-linejoin="round"/>
${T(195,82,"B")}${T(98,120,"A")}${T(298,74,"C")}`);

/* Kedudukan mata membaca meniskus: P, Q, R */
F.meniskus=()=>S(360,220,`
<rect x="150" y="20" width="60" height="190" rx="4" fill="rgba(255,255,255,.05)" stroke="#cfe0ff" stroke-width="2.5"/>
<path d="M152 210V110q28 20 56 0V210z" fill="#3d8bff" opacity=".7"/>
${[40,70,100,130,160,190].map(y=>`<line x1="150" y1="${y}" x2="166" y2="${y}" stroke="#cfe0ff" stroke-width="1.5"/>`).join("")}
${[["P",60],["Q",120],["R",180]].map(([s,y])=>`<ellipse cx="60" cy="${y}" rx="18" ry="10" fill="#fff"/><circle cx="66" cy="${y}" r="6" fill="#04103a"/>${L(80,y,178,120,1)}${T(30,y+5,s)}`).join("")}`);

/* Jadual Berkala ringkas dengan unsur W, X, Y, Z */
F.jadual=()=>{let b="";const cw=17,ch=24,x0=40,y0=30;
 const cell=(g,p,lab)=>{const x=x0+(g-1)*cw,y=y0+(p-1)*ch;b+=`<rect x="${x}" y="${y}" width="${cw-2}" height="${ch-2}" rx="2" fill="${lab?"#ffc83d":"rgba(124,196,255,.25)"}" stroke="#cfe0ff" stroke-width=".8"/>`;if(lab)b+=`<text x="${x+7.5}" y="${y+16}" fill="#04103a" font-family="Nunito" font-weight="900" font-size="12" text-anchor="middle">${lab}</text>`};
 const mark={"1,3":"W","18,2":"X","8,4":"Y","17,3":"Z"};
 for(let p=1;p<=4;p++)for(let g=1;g<=18;g++){if(p===1&&g!==1&&g!==18)continue;if((p===2||p===3)&&g>2&&g<13)continue;cell(g,p,mark[g+","+p])}
 for(let p=1;p<=4;p++)b+=T(28,y0+(p-1)*ch+16,p);
 b+=T(x0+7,y0-8,"1")+T(x0+17*cw+7,y0-8,"18")+`<text x="${x0+150}" y="${y0+4*ch+22}" fill="#a9b8e6" font-family="Nunito" font-size="12" text-anchor="middle">Nombor di kiri = kala · nombor di atas = kumpulan</text>`;
 return S(370,150,b)};

/* Segi tiga api */
F.segitigaApi=()=>S(360,210,`<path d="M180 25L320 185H40z" fill="rgba(255,79,109,.25)" stroke="#ff8a5c" stroke-width="5" stroke-linejoin="round"/>
<path d="M180 120c-18 20-14 40 0 46 14-6 18-26 0-46z" fill="#ffc83d"/>
${T(95,100,"Haba","end")}${T(265,100,"Oksigen","start")}${T(180,205,"Bahan api")}`);

/* Pantulan cermin satah: [label sudut tuju, label sudut pantulan] */
F.pantulan=l=>S(360,210,`<rect x="40" y="170" width="280" height="10" fill="#9fb3d9"/>${[...Array(14)].map((_,i)=>`<line x1="${48+i*20}" y1="180" x2="${40+i*20}" y2="192" stroke="#9fb3d9" stroke-width="2"/>`).join("")}
${L(180,170,180,25,1)}${T(180,18,"garis normal")}
<line x1="80" y1="50" x2="180" y2="170" stroke="#ffc83d" stroke-width="4"/><line x1="180" y1="170" x2="280" y2="50" stroke="#ffc83d" stroke-width="4"/>
<path d="M130 110l-6 0" stroke="#ffc83d"/><polygon points="130,110 122,96 138,102" fill="#ffc83d"/><polygon points="230,110 238,96 222,102" fill="#ffc83d"/>
<path d="M180 125a45 45 0 0 0-29 11" fill="none" stroke="#fff" stroke-width="2"/><path d="M180 125a45 45 0 0 1 29 11" fill="none" stroke="#fff" stroke-width="2"/>
${T(150,120,l[0],"end")}${T(210,120,l[1],"start")}${T(80,42,"sinar tuju")}${T(280,42,"sinar pantulan")}`);

/* Prisma dan spektrum */
F.prisma=()=>{const c=["#ff4f6d","#ff9a3d","#ffd23f","#2ee59d","#3d8bff","#5b4bff","#b06bff"],n=["Merah","Jingga","Kuning","Hijau","Biru","Indigo","Ungu"];
 return S(380,210,`<path d="M150 30l70 130H80z" fill="rgba(255,255,255,.12)" stroke="#fff" stroke-width="3"/><line x1="10" y1="100" x2="118" y2="104" stroke="#fff" stroke-width="5"/>${T(50,92,"cahaya putih")}
 ${c.map((k,i)=>`<line x1="190" y1="108" x2="300" y2="${70+i*16}" stroke="${k}" stroke-width="5"/>${T(306,75+i*16,n[i],"start")}`).join("")}`)};

/* Lapisan Bumi: [kerak, mantel, teras luar, teras dalam] */
F.lapisanBumi=l=>S(400,210,`<g transform="translate(140,190)">
<path d="M-125 0a125 125 0 0 1 250 0z" fill="#7a4a2a"/><path d="M-117 0a117 117 0 0 1 234 0z" fill="#ff7a2f"/>
<path d="M-70 0a70 70 0 0 1 140 0z" fill="#ffb83d"/><path d="M-32 0a32 32 0 0 1 64 0z" fill="#fff4b0"/></g>
${L(140,68,280,30)}${T(284,34,l[0],"start")}${L(230,140,280,80)}${T(284,84,l[1],"start")}${L(195,160,280,130)}${T(284,134,l[2],"start")}${L(150,180,280,180)}${T(284,184,l[3],"start")}`);

/* Kitar air: [P penyejatan, Q kondensasi, R kerpasan, S air larian] */
F.kitarAir=l=>S(400,220,`<rect x="0" y="170" width="200" height="50" fill="#3d8bff" opacity=".7"/><path d="M200 220L200 170 260 120 320 90 380 140V220z" fill="#5d7a3a"/>
<circle cx="40" cy="35" r="20" fill="#ffc83d"/>
<path d="M200 55a22 22 0 0 1 40-12 18 18 0 0 1 32 14 16 16 0 0 1-8 30h-62a17 17 0 0 1-2-32z" fill="#e8eefc"/>
<g stroke="#7cc4ff" stroke-width="3" fill="none"><path d="M90 160V80M90 80l-7 10M90 80l7 10"/><path d="M130 60h60M190 60l-10-7M190 60l-10 7"/><path d="M265 95v40M268 100v40M258 100v40" stroke-dasharray="4 5"/><path d="M300 160q-50 25-100 15M200 175l10-8M200 175l12 4"/></g>
${T(76,120,l[0],"end")}${T(160,50,l[1])}${T(300,125,l[2],"start")}${T(270,205,l[3])}`);

window.FIG=F;
})();
