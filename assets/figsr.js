/* Rajah SVG sekolah rendah (Tahun 2 dan 3, Matematik dan Sains). Parameter dihantar sebagai senarai. */
(function(){
const e=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const T=(x,y,s,o)=>{o=o||{};return `<text x="${x}" y="${y}" fill="${o.c||"#fff"}" font-family="Nunito,sans-serif" font-weight="${o.w||800}" font-size="${o.s||16}" text-anchor="${o.a||"middle"}">${e(s)}</text>`};
const S=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const ln=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||"#fff"}" stroke-width="${w||3}"${d?' stroke-dasharray="6 5"':""} stroke-linecap="round"/>`;
const COL=["#ffc83d","#3d8bff","#ff4f6d","#2ee59d","#b06bff","#ff9a3d"];
const F=window.FIG=Object.assign(window.FIG||{},{});

/* Jam analog: [jam, minit] */
F.jam=l=>{const h=+l[0]||12,m=+l[1]||0,cx=110,cy=110;let d="";
 for(let i=0;i<60;i++){const a=i*Math.PI/30,r1=i%5?88:80;d+=ln(cx+r1*Math.sin(a),cy-r1*Math.cos(a),cx+94*Math.sin(a),cy-94*Math.cos(a),"#0b2a7a",i%5?1.5:4)}
 for(let i=1;i<=12;i++){const a=i*Math.PI/6;d+=T(cx+66*Math.sin(a),cy-66*Math.cos(a)+7,i,{c:"#0b2a7a",s:20,w:900})}
 const ha=((h%12)+m/60)*Math.PI/6,ma=m*Math.PI/30;
 return S(220,220,`<circle cx="${cx}" cy="${cy}" r="102" fill="#fff" stroke="#3d8bff" stroke-width="8"/>${d}${ln(cx,cy,cx+46*Math.sin(ha),cy-46*Math.cos(ha),"#ff4f6d",8)}${ln(cx,cy,cx+76*Math.sin(ma),cy-76*Math.cos(ma),"#0b2a7a",5)}<circle cx="${cx}" cy="${cy}" r="7" fill="#ffc83d"/>`)};

/* Wang: ["RM50","RM10","50sen",...] */
const NOTE={"RM100":"#b06bff","RM50":"#3dc4b0","RM20":"#ff9a3d","RM10":"#ff4f6d","RM5":"#2ee59d","RM1":"#3d8bff"};
F.wang=l=>{let x=10,y=10,b="",rowH=0;const W=440;
 l.forEach(it=>{if(NOTE[it]){if(x+110>W){x=10;y+=rowH+10;rowH=0}b+=`<rect x="${x}" y="${y}" width="104" height="54" rx="6" fill="${NOTE[it]}" stroke="#fff" stroke-width="2"/><circle cx="${x+16}" cy="${y+27}" r="8" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/>${T(x+60,y+34,it,{s:17,w:900})}`;x+=112;rowH=Math.max(rowH,54)}
  else{const v=it.replace("sen","");if(x+64>W){x=10;y+=rowH+10;rowH=0}const r=v==="50"?28:v==="20"?25:v==="10"?22:20;b+=`<circle cx="${x+30}" cy="${y+30}" r="${r}" fill="${v==="50"||v==="20"?"#ffc83d":"#d8e2f5"}" stroke="#fff" stroke-width="2"/>${T(x+30,y+30+5,v,{c:"#3a2a00",s:15,w:900})}`;x+=66;rowH=Math.max(rowH,60)}});
 return S(W,y+rowH+10,b)};

/* Blok nilai tempat: [ribu, ratus, puluh, sa] */
F.blok=l=>{const [k,r,p,s]=l.map(n=>+n||0);let x=10,b="";const H=130;
 for(let i=0;i<k;i++){b+=`<g transform="translate(${x},20)"><rect width="60" height="60" fill="#ff4f6d" stroke="#fff" stroke-width="2"/><path d="M0 0l20-16h60l-20 16zM60 0l20-16v60l-20 16z" fill="#c9304f" stroke="#fff" stroke-width="2"/></g>`;x+=90}
 for(let i=0;i<r;i++){b+=`<rect x="${x}" y="30" width="60" height="60" fill="#3d8bff" stroke="#fff" stroke-width="2"/>`;for(let j=1;j<10;j++)b+=ln(x+j*6,30,x+j*6,90,"rgba(255,255,255,.45)",1)+ln(x,30+j*6,x+60,30+j*6,"rgba(255,255,255,.45)",1);x+=68}
 for(let i=0;i<p;i++){b+=`<rect x="${x}" y="30" width="8" height="60" fill="#2ee59d" stroke="#fff" stroke-width="1.5"/>`;x+=13}
 if(p)x+=6;
 for(let i=0;i<s;i++){b+=`<rect x="${x+(i%3)*12}" y="${78-Math.floor(i/3)*12}" width="10" height="10" fill="#ffc83d" stroke="#fff" stroke-width="1"/>`;if(i%3===2||i===s-1){}}
 x+=Math.min(s,3)*12+10;
 return S(Math.max(x,120),H,b+T(10,122,[k&&k+" ribu",r&&r+" ratus",p&&p+" puluh",s&&s+" sa"].filter(Boolean).join(" · "),{a:"start",s:14,c:"#a9b8e6"}))};

/* Pecahan: [berlorek, bahagian, "b" bulatan | "r" segi empat] */
F.pecahan=l=>{const n=+l[0],d=+l[1],sh=l[2]||"b";let b="";
 if(sh==="r"){const w=300/d;for(let i=0;i<d;i++)b+=`<rect x="${10+i*w}" y="20" width="${w}" height="90" fill="${i<n?"#ffc83d":"rgba(255,255,255,.08)"}" stroke="#fff" stroke-width="3"/>`;return S(320,130,b)}
 const cx=80,cy=80,r=70;
 if(d===1)return S(160,160,`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${n?"#ffc83d":"none"}" stroke="#fff" stroke-width="3"/>`);
 for(let i=0;i<d;i++){const a1=i*2*Math.PI/d-Math.PI/2,a2=(i+1)*2*Math.PI/d-Math.PI/2;b+=`<path d="M${cx} ${cy}L${cx+r*Math.cos(a1)} ${cy+r*Math.sin(a1)}A${r} ${r} 0 ${d===1?1:0} 1 ${cx+r*Math.cos(a2)} ${cy+r*Math.sin(a2)}z" fill="${i<n?"#ffc83d":"rgba(255,255,255,.08)"}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`}
 return S(160,160,b)};

/* Bentuk 3D: [nama] */
const B3={
 kubus:`<path d="M40 70h90v90H40z" fill="#3d8bff"/><path d="M40 70l35-30h90l-35 30z" fill="#7cc4ff"/><path d="M130 70l35-30v90l-35 30z" fill="#1f5eff"/><path d="M40 70h90v90H40zM40 70l35-30h90v90l-35 30M130 70l35-30" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`,
 kuboid:`<path d="M20 90h140v70H20z" fill="#ff4f6d"/><path d="M20 90l35-30h140l-35 30z" fill="#ff8aa0"/><path d="M160 90l35-30v70l-35 30z" fill="#c9304f"/><path d="M20 90h140v70H20zM20 90l35-30h140v70l-35 30M160 90l35-30" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`,
 silinder:`<path d="M50 50v100a50 16 0 0 0 100 0V50" fill="#2ee59d" stroke="#fff" stroke-width="3"/><ellipse cx="100" cy="50" rx="50" ry="16" fill="#8ff5c8" stroke="#fff" stroke-width="3"/>`,
 kon:`<path d="M100 25L50 150a50 16 0 0 0 100 0z" fill="#ff9a3d" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M50 150a50 16 0 0 1 100 0" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 5"/>`,
 sfera:`<circle cx="100" cy="95" r="65" fill="#b06bff" stroke="#fff" stroke-width="3"/><ellipse cx="100" cy="95" rx="65" ry="18" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-dasharray="5 5"/><circle cx="78" cy="70" r="12" fill="rgba(255,255,255,.35)"/>`,
 piramid:`<path d="M100 25L40 140l70 25 50-35z" fill="#ffc83d" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M100 25l10 140" stroke="#fff" stroke-width="3"/><path d="M100 25L160 130M40 140l60-20 60 10" stroke="#fff" stroke-width="2" stroke-dasharray="5 5" fill="none"/>`,
 prismaSegiTiga:`<path d="M30 150l40-80 40 80z" fill="#3dc4b0" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M70 70h90l40 80h-90z" fill="#2a9483" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M110 150h90" stroke="#fff" stroke-width="3"/>`};
F.bentuk3d=l=>S(220,180,B3[l[0]]||"");

/* Bentuk 2D: [nama, "s" untuk paksi simetri] */
const reg=(n,r,cx,cy)=>{let p=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;p.push((cx+r*Math.cos(a)).toFixed(1)+" "+(cy+r*Math.sin(a)).toFixed(1))}return "M"+p.join("L")+"z"};
const B2={segiEmpatSama:"M50 30h120v120H50z",segiEmpatTepat:"M20 50h180v80H20z",segiTiga:"M110 25L195 155H25z",pentagon:reg(5,72,110,95),heksagon:reg(6,72,110,90),heptagon:reg(7,72,110,92),oktagon:reg(8,72,110,90)};
F.bentuk2d=l=>{const n=l[0];let body=n==="bulatan"?`<circle cx="110" cy="90" r="70" fill="rgba(255,200,61,.25)" stroke="#ffc83d" stroke-width="4"/>`:`<path d="${B2[n]}" fill="rgba(255,200,61,.25)" stroke="#ffc83d" stroke-width="4" stroke-linejoin="round"/>`;
 if(l[1]==="s")body+=n==="segiEmpatTepat"?ln(110,35,110,145,"#ff4f6d",3,1):ln(110,10,110,172,"#ff4f6d",3,1);
 return S(220,180,body)};

/* Carta palang: [tajuk, "label:nilai", ...] (nilai hingga 10) */
F.palang=l=>{const t=l[0],d=l.slice(1).map(s=>s.split(":")),mx=Math.max(10,...d.map(x=>+x[1])),H=180,w=Math.min(70,320/d.length);let b="";
 for(let v=0;v<=mx;v+=mx>10?5:2)b+=ln(50,H-v/mx*140,60+d.length*(w+14),H-v/mx*140,"rgba(255,255,255,.18)",1)+T(42,H-v/mx*140+5,v,{a:"end",s:13,c:"#a9b8e6"});
 d.forEach(([k,v],i)=>{const h=v/mx*140,x=64+i*(w+14);b+=`<rect x="${x}" y="${H-h}" width="${w}" height="${h}" fill="${COL[i%6]}" rx="3"/>`+T(x+w/2,H+20,k,{s:14})});
 return S(Math.max(260,80+d.length*(w+14)),H+50,T(160,22,t,{c:"#ffc83d"})+ln(50,H,62+d.length*(w+14),H)+ln(50,H,50,30)+b)};

/* Carta pai: ["label:bahagian", ...] bahagian dalam pecahan atau perpuluhan */
F.pai=l=>{const d=l.map(s=>{const [k,v]=s.split(":");return [k,v.includes("/")?v.split("/").reduce((a,b)=>a/b):+v]});let a=-Math.PI/2,b="",leg="";
 d.forEach(([k,v],i)=>{const a2=a+v*2*Math.PI,big=v>.5?1:0;b+=v>=.999?`<circle cx="100" cy="100" r="80" fill="${COL[i]}" stroke="#fff" stroke-width="3"/>`:`<path d="M100 100L${100+80*Math.cos(a)} ${100+80*Math.sin(a)}A80 80 0 ${big} 1 ${100+80*Math.cos(a2)} ${100+80*Math.sin(a2)}z" fill="${COL[i]}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
  leg+=`<rect x="200" y="${40+i*30}" width="18" height="18" rx="3" fill="${COL[i]}"/>`+T(226,54+i*30,k,{a:"start",s:15});a=a2});
 return S(340,200,b+leg)};

/* Koordinat sukuan pertama: ["A:2,3", ...] grid 0 hingga 6 */
F.koord=l=>{const g=34,ox=40,oy=250;let b="";
 for(let i=0;i<=6;i++)b+=ln(ox+i*g,oy,ox+i*g,oy-6*g,"rgba(255,255,255,.2)",1)+ln(ox,oy-i*g,ox+6*g,oy-i*g,"rgba(255,255,255,.2)",1)+T(ox+i*g,oy+20,i,{s:14,c:"#a9b8e6"})+(i?T(ox-12,oy-i*g+5,i,{s:14,c:"#a9b8e6",a:"end"}):"");
 b+=ln(ox,oy,ox+6*g+14,oy)+ln(ox,oy,ox,oy-6*g-14)+T(ox+6*g+24,oy+5,"x",{s:15})+T(ox,oy-6*g-22,"y",{s:15});
 l.forEach((s,i)=>{const [n,c]=s.split(":"),[x,y]=c.split(",").map(Number);b+=`<circle cx="${ox+x*g}" cy="${oy-y*g}" r="8" fill="${COL[i%6]}" stroke="#fff" stroke-width="2"/>`+T(ox+x*g+14,oy-y*g-10,n,{a:"start",s:16,c:COL[i%6]})});
 return S(300,280,b)};

/* Pembaris: [mula, akhir] dalam cm, objek pensel diletakkan di atas */
F.pembaris=l=>{const a=+l[0],z=+l[1],u=24;let b=`<rect x="10" y="80" width="${u*12+20}" height="50" rx="4" fill="#ffc83d" stroke="#fff" stroke-width="2"/>`;
 for(let i=0;i<=12;i++){b+=ln(20+i*u,80,20+i*u,98,"#5a3a00",2)+T(20+i*u,120,i,{c:"#5a3a00",s:13});if(i<12)b+=ln(20+i*u+u/2,80,20+i*u+u/2,90,"#5a3a00",1.5)}
 const x1=20+a*u,x2=20+z*u;b+=`<path d="M${x1} 52h${x2-x1-22}l22 10-22 10H${x1}z" fill="#3d8bff" stroke="#fff" stroke-width="2"/><path d="M${x2-22} 52l22 10-22 10z" fill="#ffd9a6"/>`+ln(x1,40,x1,80,"#ff4f6d",2,1)+ln(x2,40,x2,80,"#ff4f6d",2,1);
 return S(u*12+40,140,b+T(14,138,"cm",{a:"start",s:11,c:"#5a3a00"}))};

/* Penimbang dail: [maksimum, unit, bacaan] */
F.timbang=l=>{const mx=+l[0],u=l[1],v=+l[2],cx=130,cy=130,r=90;let b=`<rect x="40" y="40" width="180" height="190" rx="24" fill="#3d8bff" stroke="#fff" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#0b2a7a" stroke-width="3"/>`;
 for(let i=0;i<20;i++){const a=i/20*2*Math.PI;b+=ln(cx+(i%5?r-10:r-18)*Math.sin(a),cy-(i%5?r-10:r-18)*Math.cos(a),cx+(r-2)*Math.sin(a),cy-(r-2)*Math.cos(a),"#0b2a7a",i%5?1.5:3);if(i%5===0)b+=T(cx+(r-32)*Math.sin(a),cy-(r-32)*Math.cos(a)+6,mx*i/20,{c:"#0b2a7a",s:15,w:900})}
 const a=v/mx*2*Math.PI;b+=ln(cx,cy,cx+(r-14)*Math.sin(a),cy-(r-14)*Math.cos(a),"#ff4f6d",4)+`<circle cx="${cx}" cy="${cy}" r="6" fill="#ff4f6d"/>`+T(cx,cy-24,u,{c:"#0b2a7a",s:16,w:900})+`<rect x="70" y="10" width="120" height="30" rx="6" fill="#a9b8e6"/>`;
 return S(260,240,b)};

/* Bikar penyukat: [maksimum ml, bacaan ml] */
F.sukat=l=>{const mx=+l[0],v=+l[1],top=30,bot=210,h=bot-top;let b=`<path d="M60 ${top}v${h}a8 8 0 0 0 8 8h104a8 8 0 0 0 8-8V${top}" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="3"/><path d="M180 ${top+30}h20l-6 10" fill="none" stroke="#fff" stroke-width="3"/>`;
 const lv=bot-v/mx*(h-20);b+=`<rect x="62" y="${lv}" width="116" height="${bot-lv+6}" fill="rgba(61,139,255,.6)"/>`;
 for(let i=0;i<=10;i++){const y=bot-i/10*(h-20);b+=ln(60,y,i%5?76:86,y,"#fff",2);if(i%5===0||mx<=500&&i%2===0)b+=T(92,y+5,mx*i/10,{a:"start",s:13})}
 return S(240,230,b+T(120,24,"ml",{s:14,c:"#a9b8e6"}))};

/* Garis nombor: [mula, langkah, bilangan, indeks "?"] */
F.garisN=l=>{const a=+l[0],st=+l[1],n=+l[2],q=+l[3],w=Math.min(70,380/(n-1));let b=ln(20,60,40+w*(n-1)+20,60);
 for(let i=0;i<n;i++){const x=40+i*w;b+=ln(x,50,x,70)+(i===q?`<rect x="${x-22}" y="78" width="44" height="28" rx="6" fill="#ffc83d"/>`+T(x,98,"?",{c:"#3a2a00",s:18}):T(x,98,a+i*st,{s:15}))}
 return S(60+w*(n-1)+20,120,b)};

/* Litar: [jenis] lengkap | suisBuka | putus | tiadaBateri | label */
F.litar=l=>{const k=l[0]||"lengkap",lab=k==="label",on=k==="lengkap"||lab;let b="";
 const wire=(d)=>`<path d="${d}" fill="none" stroke="#ffc83d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
 b+=wire("M60 60H150M210 60H300V200H230");
 b+=k==="putus"?wire("M60 60V120M60 150V200H130"):wire("M60 60V200H130");
 b+=k==="tiadaBateri"?wire("M130 200H230"):`<rect x="140" y="186" width="70" height="28" rx="6" fill="#3d8bff" stroke="#fff" stroke-width="2"/><rect x="210" y="193" width="8" height="14" fill="#fff"/>`+T(175,206,"+  −",{s:14});
 b+=k==="suisBuka"?`<circle cx="150" cy="60" r="5" fill="#fff"/><circle cx="210" cy="60" r="5" fill="#fff"/>${ln(150,60,200,32,"#fff",4)}`:`<circle cx="150" cy="60" r="5" fill="#fff"/><circle cx="210" cy="60" r="5" fill="#fff"/>${ln(150,60,210,60,"#fff",4)}`;
 b+=`<g transform="translate(300,120)">${on?`<circle r="40" fill="rgba(255,210,63,.35)"/>`:""}<path d="M-16 0a16 16 0 1 1 32 0c0 8-6 12-6 18h-20c0-6-6-10-6-18z" fill="${on?"#ffd23f":"#7a86a8"}" stroke="#fff" stroke-width="2"/><rect x="-10" y="20" width="20" height="10" rx="2" fill="#a9b8e6"/></g>`;
 if(lab){const L=l.slice(1);b+=T(175,236,L[0]||"",{c:"#ffc83d",s:18})+T(180,26,L[1]||"",{c:"#ffc83d",s:18})+T(342,105,L[2]||"",{c:"#ffc83d",s:18,a:"start"})+T(30,135,L[3]||"",{c:"#ffc83d",s:18})}
 return S(380,250,b)};

/* Bayang-bayang: [jarak lampu: dekat|jauh] */
F.bayang=l=>{const near=l[0]!=="jauh",lx=near?120:40,ox=180,sh=near?150:80;
 return S(380,220,`<rect x="320" y="20" width="14" height="180" fill="#a9b8e6"/>
 <path d="M${lx+10} 110L${ox} 80V140z" fill="rgba(255,210,63,.18)"/><path d="M${ox+12} 80L320 ${110-sh/2}V${110+sh/2}L${ox+12} 140z" fill="rgba(255,210,63,.12)"/>
 <rect x="320" y="${110-sh/2}" width="14" height="${sh}" fill="#0c1730"/>
 <circle cx="${lx}" cy="110" r="16" fill="#ffd23f"/><rect x="${lx-30}" y="96" width="20" height="28" fill="#7a86a8"/>
 <rect x="${ox}" y="80" width="12" height="60" rx="4" fill="#ff9a3d" stroke="#fff" stroke-width="2"/>
 ${T(lx-10,160,"Lampu",{s:14})}${T(ox+6,165,"Objek",{s:14})}${T(327,215,"Skrin",{s:14})}`)};

/* Gigi (rahang bawah): label [kacip, taring, geraham kecil, geraham] */
F.gigi=l=>{const t=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" stroke="#7cc4ff" stroke-width="2"/>`;let b=`<path d="M40 200c0-110 60-170 140-170s140 60 140 170" fill="none" stroke="#ff8aa0" stroke-width="40" stroke-linecap="round"/>`;
 b+=t(150,22,22,30,5)+t(186,22,22,30,5)+t(118,34,22,32,8)+t(218,34,22,32,8)+t(90,58,26,32,10)+t(242,58,26,32,10)+t(66,92,30,30,8)+t(262,92,30,30,8)+t(46,130,40,36,10)+t(272,130,40,36,10)+t(40,174,42,34,10)+t(276,174,42,34,10);
 const L=l||[];b+=ln(180,60,180,95,"#ffc83d",2)+T(180,112,L[0]||"",{c:"#ffc83d",s:18})+ln(129,68,150,140,"#ffc83d",2)+T(160,158,L[1]||"",{c:"#ffc83d",s:18})+ln(96,108,170,190,"#ffc83d",2)+T(180,206,L[2]||"",{c:"#ffc83d",s:18})+ln(312,150,345,150,"#ffc83d",2)+T(352,156,L[3]||"",{c:"#ffc83d",s:18,a:"start"});
 return S(390,230,b)};

/* Sistem pencernaan: label [mulut, esofagus, perut, usus kecil, usus besar, dubur] */
F.cerna=l=>{const L=l||[];return S(380,320,`<path d="M150 20c-40 0-60 30-60 60v40c0 30 10 60 10 90v110h90V210c0-30 10-60 10-90V80c0-30-20-60-50-60z" fill="rgba(255,200,160,.12)" stroke="rgba(255,255,255,.3)" stroke-width="2"/>
 <ellipse cx="150" cy="44" rx="18" ry="8" fill="#ff8aa0"/>
 <path d="M150 52V120" stroke="#ff8aa0" stroke-width="8"/>
 <path d="M150 120c30-6 50 8 44 30-6 20-40 22-56 10" fill="#ff6f8a" stroke="#fff" stroke-width="2"/>
 <path d="M112 190h76v70h-76z" fill="none" stroke="#c78a50" stroke-width="14" stroke-linejoin="round"/>
 <path d="M126 204c20 0 30 10 50 0M126 220c20 10 30-6 50 4M126 236c20 0 30 10 50 0M126 250c10 0 20 4 30 0" fill="none" stroke="#ffb27a" stroke-width="8" stroke-linecap="round"/>
 <path d="M150 260v34" stroke="#c78a50" stroke-width="8"/>
 ${ln(170,44,250,44,"#ffc83d",2)}${T(256,50,L[0]||"",{a:"start",c:"#ffc83d",s:17})}
 ${ln(154,86,250,86,"#ffc83d",2)}${T(256,92,L[1]||"",{a:"start",c:"#ffc83d",s:17})}
 ${ln(190,138,250,130,"#ffc83d",2)}${T(256,136,L[2]||"",{a:"start",c:"#ffc83d",s:17})}
 ${ln(170,226,250,226,"#ffc83d",2)}${T(256,232,L[3]||"",{a:"start",c:"#ffc83d",s:17})}
 ${ln(105,200,60,180,"#ffc83d",2)}${T(54,176,L[4]||"",{a:"end",c:"#ffc83d",s:17})}
 ${ln(150,294,250,300,"#ffc83d",2)}${T(256,306,L[5]||"",{a:"start",c:"#ffc83d",s:17})}`)};

/* Sistem Suria: label 8 planet ikut urutan dari Matahari */
F.suria=l=>{const P=[[8,"#b8b8b8"],[12,"#e8c27a"],[12,"#3d8bff"],[10,"#ff6a3d"],[24,"#e0a96d"],[20,"#e8d08a"],[15,"#8fe3f0"],[15,"#3d5bff"]];let x=70,b=`<circle cx="0" cy="110" r="70" fill="#ffc83d"/>`;const L=l||[];
 P.forEach(([r,c],i)=>{x+=r+16;b+=`<circle cx="${x}" cy="110" r="${r}" fill="${c}"/>`+(i===5?`<ellipse cx="${x}" cy="110" rx="${r+12}" ry="5" fill="none" stroke="#e8d08a" stroke-width="3"/>`:"")+T(x,i%2?160:70,L[i]||"",{c:"#ffc83d",s:16});x+=r});
 return S(x+40,190,b)};

/* Kitar hidup: [peringkat...] disusun dalam bulatan */
F.kitar=l=>{const n=l.length,cx=180,cy=130,r=90;let b=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="3" stroke-dasharray="4 8"/>`;
 l.forEach((s,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),a2=a+Math.PI/n,ax=cx+r*Math.cos(a2),ay=cy+r*Math.sin(a2);
  b+=`<path d="M${ax-6*Math.sin(a2)} ${ay+6*Math.cos(a2)}l${8*Math.cos(a2)+6*Math.sin(a2)} ${8*Math.sin(a2)-6*Math.cos(a2)}" stroke="#7cc4ff" stroke-width="3"/><rect x="${x-58}" y="${y-18}" width="116" height="34" rx="17" fill="${COL[i%6]}"/>`+T(x,y+5,s,{c:"#0c1730",s:15,w:900})});
 return S(360,260,b)};

/* Takal: [tetap | bolehGerak] */
F.takal=l=>{const tetap=l[0]!=="bolehGerak";
 return S(360,260,tetap?`<rect x="40" y="10" width="220" height="14" fill="#a9b8e6"/><path d="M150 24v22" stroke="#fff" stroke-width="4"/><circle cx="150" cy="70" r="26" fill="#7cc4ff" stroke="#fff" stroke-width="3"/><circle cx="150" cy="70" r="5" fill="#0c1730"/>
 <path d="M124 70v120M176 70v80" stroke="#ffc83d" stroke-width="4"/><rect x="104" y="190" width="40" height="36" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>${T(124,214,"Beban",{s:12})}<path d="M176 150l0 40" stroke="#ffc83d" stroke-width="4"/><path d="M168 182l8 14 8-14" fill="none" stroke="#2ee59d" stroke-width="4"/>${T(200,200,"Tarik ke bawah",{a:"start",s:14,c:"#2ee59d"})}`
 :`<rect x="40" y="10" width="220" height="14" fill="#a9b8e6"/><path d="M124 24v126M176 150V40" stroke="#ffc83d" stroke-width="4"/><circle cx="150" cy="150" r="26" fill="#7cc4ff" stroke="#fff" stroke-width="3"/><circle cx="150" cy="150" r="5" fill="#0c1730"/><path d="M150 176v14" stroke="#fff" stroke-width="4"/><rect x="128" y="190" width="44" height="36" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>${T(150,214,"Beban",{s:12})}<path d="M168 54l8-14 8 14" fill="none" stroke="#2ee59d" stroke-width="4"/>${T(192,60,"Tarik ke atas",{a:"start",s:14,c:"#2ee59d"})}`)};

/* Objek: [jenis] gambar ringkas untuk soalan sains */
F.obj=l=>{const k=l[0];const P={
 tapis:`<path d="M60 40h120l-50 60v40" fill="rgba(255,255,255,.1)" stroke="#fff" stroke-width="3"/><path d="M75 46l45 50 45-50z" fill="#f2f6ff"/><path d="M90 170h60v-20H90z" fill="rgba(61,139,255,.5)" stroke="#fff" stroke-width="3"/>${T(200,70,"kertas turas",{a:"start",s:14})}`,
 magnet:`<path d="M60 40v70a50 50 0 0 0 100 0V40h-34v70a16 16 0 0 1-32 0V40z" fill="#ff4f6d" stroke="#fff" stroke-width="3"/><rect x="60" y="40" width="34" height="24" fill="#d8e2f5"/><rect x="126" y="40" width="34" height="24" fill="#d8e2f5"/>${[[70,190],[100,200],[130,186],[150,204]].map(([x,y])=>`<rect x="${x}" y="${y}" width="16" height="4" fill="#a9b8e6" transform="rotate(30 ${x} ${y})"/>`).join("")}`,
 ayak:`<ellipse cx="120" cy="70" rx="80" ry="18" fill="none" stroke="#fff" stroke-width="4"/><path d="M40 70v30a80 18 0 0 0 160 0V70" fill="none" stroke="#fff" stroke-width="4"/>${[...Array(7)].map((_,i)=>ln(56+i*21,84,56+i*21,112,"rgba(255,255,255,.5)",1.5)).join("")}<circle cx="90" cy="64" r="8" fill="#9a6532"/><circle cx="130" cy="62" r="10" fill="#9a6532"/><circle cx="110" cy="150" r="3" fill="#e8c27a"/><circle cx="125" cy="162" r="3" fill="#e8c27a"/><circle cx="100" cy="168" r="3" fill="#e8c27a"/>`,
 litmus:`<rect x="60" y="30" width="28" height="140" rx="4" fill="#3d8bff" stroke="#fff" stroke-width="2"/><rect x="150" y="30" width="28" height="140" rx="4" fill="#ff4f6d" stroke="#fff" stroke-width="2"/>${T(74,190,"biru",{s:14})}${T(164,190,"merah",{s:14})}`};
 return S(320,210,P[k]||"")};

F.litarLabel=l=>F.litar(["label",...l]);
/* Grid luas: baris rentetan, "#" = petak berlorek (1 cm × 1 cm) */
F.grid=l=>{const g=30,R=l.length,Cn=Math.max(...l.map(r=>r.length));let b="";
 l.forEach((r,y)=>[...r].forEach((c,x)=>{b+=`<rect x="${10+x*g}" y="${10+y*g}" width="${g}" height="${g}" fill="${c==="#"?"#3d8bff":c==="h"?"rgba(61,139,255,.45)":"none"}" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>`;if(c==="h")b+=`<path d="M${10+x*g} ${10+y*g+g}L${10+x*g+g} ${10+y*g}V${10+y*g+g}z" fill="#3d8bff"/>`}));
 return S(20+Cn*g,20+R*g+22,b+T(10,R*g+30,"□ = 1 cm²",{a:"start",s:13,c:"#a9b8e6"}))};
/* Kubus 1 cm susun: [panjang, lebar, tinggi] */
F.susunKubus=l=>{const [p,w,h]=l.map(Number),u=26,dx=u*.55,dy=u*.45;let b="";const W=40+p*u+w*dx,H=30+h*u+w*dy;
 const cube=(x,y)=>`<path d="M${x} ${y}h${u}v${u}h-${u}z" fill="#ffc83d" stroke="#5a3a00" stroke-width="1.5"/><path d="M${x} ${y}l${dx} -${dy}h${u}l-${dx} ${dy}z" fill="#ffe08a" stroke="#5a3a00" stroke-width="1.5"/><path d="M${x+u} ${y}l${dx} -${dy}v${u}l-${dx} ${dy}z" fill="#d9a200" stroke="#5a3a00" stroke-width="1.5"/>`;
 for(let z=w-1;z>=0;z--)for(let y=0;y<h;y++)for(let x=0;x<p;x++)b+=cube(20+x*u+z*dx,H-10-(y+1)*u-z*dy);
 return S(W,H,b)};

/* Bulatan: [jejari, "j"|"d"] tunjuk jejari atau diameter */
F.bulatanJ=l=>{const r=+l[0],k=l[1]||"j";return S(260,200,`<circle cx="130" cy="100" r="80" fill="rgba(124,196,255,.12)" stroke="#7cc4ff" stroke-width="4"/><circle cx="130" cy="100" r="5" fill="#ffc83d"/>${k==="d"?ln(50,100,210,100,"#ffc83d",4)+T(130,92,(r*2)+" cm",{c:"#ffc83d",s:16}):ln(130,100,210,100,"#ffc83d",4)+T(170,92,r+" cm",{c:"#ffc83d",s:16})}${T(130,124,"O",{s:13,c:"#a9b8e6"})}`)};
/* Segi tiga dengan sudut: [A, B, C] (nombor atau "?") */
F.sudutTiga=l=>S(300,200,`<path d="M30 180L270 180L110 30z" fill="rgba(255,200,61,.15)" stroke="#ffc83d" stroke-width="4" stroke-linejoin="round"/>${T(64,170,l[0]+"°",{s:16})}${T(232,170,l[1]+"°",{s:16})}${T(112,66,l[2]+"°",{s:16})}`);
/* Gerhana: ["bulan"|"matahari"] */
F.gerhana=l=>{const bl=l[0]!=="matahari";return S(380,170,`<circle cx="40" cy="85" r="34" fill="#ffc83d"/>${T(40,150,"Matahari",{s:12})}
 ${bl?`<path d="M210 70L370 78V92L210 100z" fill="rgba(0,0,0,.55)"/><circle cx="210" cy="85" r="22" fill="#3d8bff"/>${T(210,150,"Bumi",{s:12})}<circle cx="330" cy="85" r="10" fill="#5a5a6a" stroke="#a9b8e6" stroke-width="2"/>${T(330,150,"Bulan",{s:12})}`
 :`<path d="M180 80L300 70V100L180 90z" fill="rgba(0,0,0,.55)"/><circle cx="180" cy="85" r="10" fill="#a9b8e6"/>${T(180,150,"Bulan",{s:12})}<circle cx="310" cy="85" r="26" fill="#3d8bff"/>${T(310,150,"Bumi",{s:12})}`}`)};
/* Buruj: ["pari"|"belantik"|"biduk"|"skorpio"] */
const BRJ={pari:[[150,30],[150,170],[90,95],[205,90],[170,130]],belantik:[[90,40],[200,40],[120,100],[145,104],[170,108],[100,170],[210,165]],biduk:[[40,70],[90,80],[130,95],[165,110],[175,160],[245,165],[250,115]],skorpio:[[240,40],[220,70],[200,95],[170,120],[150,150],[120,165],[90,160],[70,140],[80,120]]};
const BRL={pari:[[0,1],[2,3]],belantik:[[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]],biduk:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],skorpio:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]]};
F.buruj=l=>{const k=l[0]||"pari",P=BRJ[k];return S(300,200,`<rect width="300" height="200" fill="#050a26"/>${BRL[k].map(([a,b])=>ln(P[a][0],P[a][1],P[b][0],P[b][1],"rgba(124,196,255,.6)",2,1)).join("")}${P.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#fff1b8"/>`).join("")}`)};
})();
