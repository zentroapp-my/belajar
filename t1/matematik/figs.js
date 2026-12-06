/* Rajah SVG untuk Matematik T1 Quest */
(function(){
const e=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const T=(x,y,s,a,c)=>`<text x="${x}" y="${y}" fill="${c||"#fff"}" font-family="Nunito,sans-serif" font-weight="800" font-size="15" text-anchor="${a||"middle"}">${e(s)}</text>`;
const S=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const ln=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||"#fff"}" stroke-width="${w||3}"${d?' stroke-dasharray="6 5"':""} stroke-linecap="round"/>`;
const F={};

/* Sudut pada garis lurus: [label kiri, label kanan] */
F.garisLurus=l=>S(360,170,`${ln(20,140,340,140)}${ln(180,140,90,30)}
<path d="M150 140A30 30 0 0 0 163 115" fill="none" stroke="#ffc83d" stroke-width="3"/><path d="M215 140A35 35 0 0 0 162 110" fill="none" stroke="#7cc4ff" stroke-width="3"/>
${T(120,128,l[0],"middle","#ffc83d")}${T(232,118,l[1],"middle","#7cc4ff")}`);

/* Dua garis selari dipotong garis rentas lintang. Label: [atas-kanan simpang atas, bawah-kanan simpang atas, atas-kanan simpang bawah, atas-kiri simpang bawah] */
F.selari=l=>S(380,230,`${ln(20,70,360,70)}${ln(20,160,360,160)}${ln(90,215,290,15,"#7cc4ff")}
<path d="M332 64l10 6-10 6M332 154l10 6-10 6" fill="none" stroke="#fff" stroke-width="3"/>
${l[0]?T(250,58,l[0],"start","#ffc83d"):""}${l[1]?T(250,94,l[1],"start","#ffc83d"):""}${l[2]?T(160,148,l[2],"start","#ffc83d"):""}${l[3]?T(130,148,l[3],"end","#ffc83d"):""}`);

/* Segi tiga: [sudut puncak, sudut kiri, sudut kanan, sudut peluaran kanan] */
F.segiTiga=l=>S(380,200,`<path d="M60 170H260L150 30z" fill="rgba(124,196,255,.18)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${l[3]?ln(260,170,350,170,"#fff",3,1):""}
${l[0]?T(150,62,l[0],"middle","#ffc83d"):""}${l[1]?T(92,162,l[1],"middle","#ffc83d"):""}${l[2]?T(232,162,l[2],"middle","#ffc83d"):""}${l[3]?`<path d="M290 170A30 30 0 0 0 278 147" fill="none" stroke="#7cc4ff" stroke-width="3"/>${T(310,158,l[3],"middle","#7cc4ff")}`:""}`);

/* Trapezium: [sisi atas, sisi bawah, tinggi] */
F.trapezium=l=>S(360,200,`<path d="M100 40H240L300 160H50z" fill="rgba(255,200,61,.18)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${ln(100,40,100,160,"#7cc4ff",2,1)}<path d="M100 148h12v12" fill="none" stroke="#7cc4ff" stroke-width="2"/>
${T(170,30,l[0])}${T(175,185,l[1])}${T(110,110,l[2],"start","#7cc4ff")}`);

/* Bentuk L: 10 x 8 dengan potongan 4 x 3 di bucu kanan atas */
F.bentukL=()=>S(360,240,`<path d="M60 40H200V100H300V200H60z" fill="rgba(124,196,255,.2)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
${T(180,225,"10 cm")}${T(48,125,"8 cm","end")}${T(250,92,"4 cm")}${T(312,155,"5 cm","start")}${T(130,32,"6 cm")}${T(212,75,"3 cm","start")}`);

/* Gambar rajah Venn: [unsur dalam A, unsur luar A] */
F.venn=l=>S(360,210,`<rect x="20" y="20" width="320" height="170" rx="10" fill="none" stroke="#fff" stroke-width="3"/>${T(38,44,"ξ")}
<ellipse cx="150" cy="105" rx="85" ry="60" fill="rgba(61,139,255,.3)" stroke="#fff" stroke-width="3"/>${T(150,38,"A","middle","#7cc4ff")}
${T(150,110,l[0])}${T(290,110,l[1])}`);

/* Carta palang bilangan buku dibaca */
F.carta=()=>{const d=[["Isn",4],["Sel",7],["Rab",3],["Kha",6],["Jum",5]];let b=`${ln(50,180,340,180)}${ln(50,180,50,20)}`;
 for(let v=0;v<=8;v+=2)b+=ln(46,180-v*19,50,180-v*19)+T(40,185-v*19,v,"end");
 d.forEach(([n,v],i)=>{const x=70+i*55;b+=`<rect x="${x}" y="${180-v*19}" width="34" height="${v*19}" fill="#3d8bff" stroke="#fff" stroke-width="1.5"/>`+T(x+17,198,n)});
 return S(360,230,b+T(195,222,"Hari")+`<text x="14" y="100" fill="#fff" font-family="Nunito" font-weight="800" font-size="13" text-anchor="middle" transform="rotate(-90 14 100)">Bilangan buku</text>`)};

/* Segi tiga bersudut tegak: [sisi tapak, sisi tegak, hipotenus] */
F.pyth=l=>S(360,210,`<path d="M70 170H270V40z" fill="rgba(124,196,255,.18)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M254 170v-16h16" fill="none" stroke="#fff" stroke-width="2"/>
${T(170,195,l[0])}${T(282,110,l[1],"start")}${T(150,96,l[2],"middle","#ffc83d")}`);

/* Garis nombor ketaksamaan: [nilai, "p" penuh / "k" kosong, "r" kanan / "l" kiri] */
F.gnK=l=>{const v=+l[0],x0=40,step=40,X=n=>x0+(n+3)*step;let b=ln(20,100,340,100);
 for(let n=-3;n<=4;n++)b+=ln(X(n),92,X(n),108)+T(X(n),132,n);
 const cx=X(v),end=l[2]==="r"?335:25;
 b+=`<path d="M${cx} 70H${end}" stroke="#3d8bff" stroke-width="5"/><path d="M${end} 62l${l[2]==="r"?12:-12} 8l${l[2]==="r"?-12:12} 8z" fill="#3d8bff"/>`+ln(cx,70,cx,100,"#3d8bff",3)+`<circle cx="${cx}" cy="70" r="9" fill="${l[1]==="p"?"#3d8bff":"#0b1d55"}" stroke="#3d8bff" stroke-width="3"/>`;
 return S(360,150,b)};

window.FIG=F;
})();
