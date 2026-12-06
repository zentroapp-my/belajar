/* Mini-game dan makmal maya. Setiap permainan: {t: tajuk, d: penerangan, run(api)}. api.done(betul, jumlah) menamatkan permainan. */
(function(){
const G={};
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
const T=(x,y,s,o)=>`<text x="${x}" y="${y}" fill="${(o&&o.c)||"#fff"}" font-family="Nunito,sans-serif" font-weight="800" font-size="${(o&&o.s)||14}" text-anchor="${(o&&o.a)||"middle"}">${s}</text>`;
/* soalan pendek berturut-turut di dalam elemen tertentu */
function qseq(a,el,list,cb){let i=0,ok=0;const one=()=>{if(i>=list.length)return cb(ok);const [q,opts,ex]=list[i],o=a.shuf(opts);
 el.innerHTML=`<div class="task">${q}</div><div class="opts" style="margin-top:10px">${o.map((v,k)=>`<button class="ch" data-k="${k}">${v}</button>`).join("")}</div><div class="fbq"></div>`;
 el.querySelector(".opts").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const good=o[+b.dataset.k]===opts[0];if(good)ok++;a.award(good);
  el.querySelectorAll(".opts .ch").forEach(x=>{x.disabled=true;if(o[+x.dataset.k]===opts[0])x.classList.add("ok")});if(!good)b.classList.add("no");
  el.querySelector(".fbq").innerHTML=`<div class="fb ${good?"ok":"no"}"><b>${good?"Tepat!":"Belum tepat."}</b><div>${ex||""}</div><div class="r"><button class="btn">TERUSKAN</button></div></div>`;
  el.querySelector(".fbq .btn").addEventListener("click",()=>{i++;one()})})};one()}
const fb=(ok,msg,btn)=>`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Tepat!":"Belum tepat."}</b><div>${msg}</div><div class="r"><button class="btn" id="gnx">${btn||"TERUSKAN"}</button></div></div>`;

/* ===================== SAINS ===================== */
G.gula={t:"Makmal: Gula Larut",d:"Ubah suhu air, catat masa gula larut",run(a){
 const time=T0=>Math.round(150-1.5*(T0-20)),rows=new Map();let busy=false;
 const pic=(T0,f)=>{const r=Math.round(60+(T0-20)*3),bl=Math.round(220-(T0-20)*3),s=26*(1-f);return svg(320,200,`<path d="M100 40v130a12 12 0 0 0 12 12h96a12 12 0 0 0 12-12V40" fill="none" stroke="#fff" stroke-width="4"/><rect x="104" y="80" width="112" height="98" rx="8" fill="rgb(${r},120,${bl})" opacity=".55"/>${s>1?`<rect x="${160-s/2}" y="${172-s}" width="${s}" height="${s}" fill="#fff" stroke="#cfe0ff"/>`:""}<rect x="246" y="40" width="12" height="120" rx="6" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="2"/><rect x="249" y="${160-(T0-20)*1.6}" width="6" height="${(T0-20)*1.6+20}" fill="#ff4f6d"/>${T(252,30,T0+"°C",{c:"#ffc83d"})}${T(160,30,"100 ml air + 5 g gula")}`)};
 a.A(`<h2>Makmal Maya: Kesan suhu air terhadap masa gula larut</h2><div class="lab"><div class="task">Jalankan eksperimen pada sekurang-kurangnya 3 suhu yang berbeza. Jisim gula (5 g) dan isi padu air (100 ml) sentiasa sama.</div>
 <div class="labfig" id="pic">${pic(30,0)}</div><div class="ctl"><label for="tt">Suhu air</label><input type="range" id="tt" min="20" max="80" step="10" value="30"><span class="val" id="tv">30°C</span><button class="btn" id="go">LARUTKAN</button></div>
 <div class="scroll"><table class="dt" id="tb"></table></div><div id="qz"></div></div>`);
 const T0=()=>+a.$("tt").value;
 a.$("tt").addEventListener("input",()=>{a.$("tv").textContent=T0()+"°C";a.$("pic").innerHTML=pic(T0(),0)});
 const tbl=()=>{const r=[...rows.entries()].sort((x,y)=>x[0]-y[0]);a.$("tb").innerHTML=`<tr><th>Suhu air (°C)</th>${r.map(x=>`<td>${x[0]}</td>`).join("")}</tr><tr><th>Masa gula larut (s)</th>${r.map(x=>`<td>${x[1]}</td>`).join("")}</tr>`};
 a.$("go").addEventListener("click",()=>{if(busy)return;busy=true;const t0=T0();let f=0;const iv=setInterval(()=>{f+=.1;a.$("pic")&&(a.$("pic").innerHTML=pic(t0,Math.min(1,f)));if(f>=1){clearInterval(iv);busy=false;rows.set(t0,time(t0));tbl();a.snd("ok");a.prog(Math.min(rows.size,3)/3*60);
  if(rows.size>=3&&!a.$("qz").innerHTML){a.$("go").disabled=true;a.$("tt").disabled=true;const r=[...rows.values()],mn=Math.min(...r),mx=Math.max(...r);
   qseq(a,a.$("qz"),[["Apakah pemboleh ubah dimanipulasikan dalam eksperimen ini?",["Suhu air","Masa gula larut","Jisim gula","Isi padu air"],"Suhu air ialah benda yang kamu ubah."],
    ["Hipotesis manakah disokong oleh data kamu?",["Semakin tinggi suhu air, semakin singkat masa gula larut","Semakin tinggi suhu air, semakin lama masa gula larut","Suhu air tidak mempengaruhi masa gula larut"],"Lihat jadual: suhu naik, masa turun."],
    ["Ramalkan masa gula larut jika suhu air ialah 90°C.",[`Kurang daripada ${mn} s`,`Lebih daripada ${mx} s`,`Tepat ${mn} s`],"Coraknya: semakin panas, semakin cepat."]],ok=>a.done(ok,3))}}},120)})}};

G.apung={t:"Makmal: Terapung atau Tenggelam",d:"Ramal dan uji ketumpatan objek dalam air",run(a){
 const O=a.shuf([["Gabus",0.24],["Kayu",0.6],["Ais",0.92],["Getah pemadam",1.2],["Batu",2.5],["Paku besi",7.9]]);let i=0,ok=0;
 const pic=(o,y)=>svg(320,200,`<rect x="60" y="70" width="200" height="115" fill="#3d8bff" opacity=".45"/><path d="M60 30v155h200V30" fill="none" stroke="#fff" stroke-width="4"/>${T(160,24,"Air: 1 g/cm³",{c:"#7cc4ff"})}<rect x="140" y="${y}" width="40" height="26" rx="5" fill="#ffc83d" stroke="#fff" stroke-width="2"/>`);
 const one=()=>{if(i>=O.length)return a.done(ok,O.length);a.prog(i/O.length*100);const [n,d]=O[i];
  a.A(`<h2>Terapung atau tenggelam? (${i+1}/${O.length})</h2><div class="lab"><div class="task">${n}: ketumpatan ${d} g/cm³. Apakah yang akan berlaku jika dimasukkan ke dalam air?</div><div class="labfig" id="pic">${pic(O[i],10)}</div>
  <div class="arcbtn"><button class="btn" data-v="1">TERAPUNG</button><button class="btn" data-v="0">TENGGELAM</button></div><div id="fb"></div></div>`);
  a.$("arena").querySelector(".arcbtn").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;a.$("arena").querySelectorAll(".arcbtn button").forEach(x=>x.disabled=true);
   const fl=d<1,good=(b.dataset.v==="1")===fl;if(good)ok++;a.award(good);let y=10;const tgt=fl?58:156;const iv=setInterval(()=>{y+=6;if(y>=tgt){y=tgt;clearInterval(iv)}a.$("pic")&&(a.$("pic").innerHTML=pic(O[i],y))},40);
   a.$("fb").innerHTML=fb(good,`${n} (${d} g/cm³) ${fl?"kurang tumpat daripada air, jadi terapung":"lebih tumpat daripada air, jadi tenggelam"}.`);a.$("gnx").addEventListener("click",()=>{clearInterval(iv);i++;one()})})};one()}};

G.zarah={t:"Makmal: Zarah dan Suhu",d:"Panaskan atau sejukkan air, lihat zarahnya",run(a){
 const N=16;let P=[...Array(N)].map((_,k)=>({x:30+(k%4)*16,y:30+Math.floor(k/4)*16,vx:Math.random()-.5,vy:Math.random()-.5}));
 const state=t=>t<0?"Pepejal (ais)":t<100?"Cecair (air)":"Gas (wap air)";
 const tasks=a.shuf([["Jadikan air sebagai PEPEJAL.",t=>t<0],["Jadikan air sebagai CECAIR.",t=>t>0&&t<100],["Jadikan air sebagai GAS.",t=>t>100]]);let i=0,ok=0;
 const draw=()=>{const t=+a.$("tt").value,sp=Math.max(.2,(t+40)/30);P.forEach((p,k)=>{if(t<0){const hx=110+(k%4)*22,hy=60+Math.floor(k/4)*22;p.x=hx+(Math.random()-.5)*2*sp;p.y=hy+(Math.random()-.5)*2*sp}else{p.x+=p.vx*sp*3;p.y+=p.vy*sp*3;const top=t<100?100:20;if(p.x<40||p.x>280)p.vx*=-1;if(p.y<top||p.y>170)p.vy*=-1;p.x=Math.min(280,Math.max(40,p.x));p.y=Math.min(170,Math.max(top,p.y))}});
  const pic=a.$("pic");if(pic)pic.innerHTML=svg(320,190,`<rect x="30" y="10" width="260" height="172" rx="10" fill="rgba(255,255,255,.04)" stroke="#fff" stroke-width="2"/>${P.map(p=>`<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="9" fill="#7cc4ff" stroke="#fff"/>`).join("")}`)};
 const one=()=>{if(i>=tasks.length){clearInterval(a.G.tm);return qseq(a,a.$("qz"),[["Apakah berlaku kepada zarah apabila suhu dinaikkan?",["Zarah bergerak lebih laju","Zarah menjadi lebih besar","Zarah berhenti bergerak","Zarah bertukar warna"],"Zarah mendapat tenaga kinetik."]],k=>a.done(ok+k,tasks.length+1))}
  a.prog(i/(tasks.length+1)*100);a.$("tk").innerHTML=`<div class="task">${tasks[i][0]}</div>`;a.$("ck").disabled=false;a.$("fb").innerHTML=""};
 a.A(`<h2>Makmal Maya: Zarah air dan suhu</h2><div class="lab"><div id="tk"></div><div class="labfig" id="pic"></div><div class="ctl"><label for="tt">Suhu</label><input type="range" id="tt" min="-30" max="130" step="5" value="25"><span class="val" id="tv">25°C</span></div><div class="ctl"><b id="st">Cecair (air)</b><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div><div id="qz"></div></div>`);
 a.$("tt").addEventListener("input",()=>{const t=+a.$("tt").value;a.$("tv").textContent=t+"°C";a.$("st").textContent=state(t)});
 a.G.tm=setInterval(draw,70);draw();
 a.$("ck").addEventListener("click",()=>{const t=+a.$("tt").value,good=tasks[i][1](t);if(good)ok++;a.award(good);a.$("ck").disabled=true;
  a.$("fb").innerHTML=fb(good,`Pada ${t}°C, air ialah ${state(t).toLowerCase()}. Ais melebur pada 0°C dan air mendidih pada 100°C.`);a.$("gnx").addEventListener("click",()=>{i++;one()})});
 one()}};

G.api={t:"Makmal: Segi Tiga Api",d:"Padamkan api dengan membuang satu unsur",run(a){
 const S=a.shuf([["Minyak dalam kuali terbakar. Kamu menutup kuali dengan penutup.","o","Penutup menghalang oksigen sampai ke api."],["Ahli bomba menyembur air pada kayu yang terbakar.","h","Air menyejukkan api dan menyingkirkan haba."],["Bomba hutan menebang pokok untuk membuat jalur api.","f","Tiada lagi bahan api untuk dibakar."]]);let i=0,ok=0;const on={f:1,o:1,h:1};
 const pic=()=>svg(320,170,`<path d="M160 20L290 155H30z" fill="rgba(255,79,109,.18)" stroke="#ff8a5c" stroke-width="4" stroke-linejoin="round"/>${on.f&&on.o&&on.h?`<path d="M160 70c-26 30-20 60 0 66 20-6 26-36 0-66z" fill="#ff8a3d"/><path d="M160 100c-10 14-8 28 0 32 8-4 10-18 0-32z" fill="#ffd23f"/>`:T(160,118,"Api padam",{c:"#7cc4ff",s:16})}${T(80,90,"Haba",{c:on.h?"#fff":"#55628a",a:"end"})}${T(240,90,"Oksigen",{c:on.o?"#fff":"#55628a",a:"start"})}${T(160,168,"Bahan api",{c:on.f?"#fff":"#55628a"})}`);
 const one=()=>{if(i>=S.length)return a.done(ok,S.length);a.prog(i/S.length*100);on.f=on.o=on.h=1;
  a.A(`<h2>Segi tiga api (${i+1}/${S.length})</h2><div class="lab"><div class="task">${S[i][0]} Unsur manakah yang disingkirkan? Matikan satu unsur, kemudian tekan SEMAK.</div><div class="labfig" id="pic">${pic()}</div>
  <div class="ctl" id="tg"><button class="toggle" data-k="f" aria-pressed="true">Bahan api</button><button class="toggle" data-k="o" aria-pressed="true">Oksigen</button><button class="toggle" data-k="h" aria-pressed="true">Haba</button><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div></div>`);
  a.$("tg").addEventListener("click",e=>{const b=e.target.closest(".toggle");if(!b||b.disabled)return;const k=b.dataset.k;on[k]=on[k]?0:1;b.setAttribute("aria-pressed",!!on[k]);a.$("pic").innerHTML=pic()});
  a.$("ck").addEventListener("click",()=>{const off=Object.keys(on).filter(k=>!on[k]),good=off.length===1&&off[0]===S[i][1];if(good)ok++;a.award(good);a.$("tg").querySelectorAll("button").forEach(x=>x.disabled=true);
   a.$("fb").innerHTML=fb(good,(off.length!==1?"Matikan satu unsur sahaja. ":"")+S[i][2]);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.pantulan={t:"Makmal: Cermin Pantulan",d:"Ramal arah sinar pantulan",run(a){
 const R=a.shuf([25,35,40,55,60]).slice(0,3);let i=0,ok=0;
 const pic=(ai,ar)=>{const rad=d=>d*Math.PI/180,L=130,cx=160,cy=170,ix=cx-L*Math.sin(rad(ai)),iy=cy-L*Math.cos(rad(ai)),rx=cx+L*Math.sin(rad(ar)),ry=cy-L*Math.cos(rad(ar));
  return svg(320,200,`<rect x="30" y="170" width="260" height="8" fill="#9fb3d9"/><line x1="160" y1="170" x2="160" y2="20" stroke="#cfe0ff" stroke-dasharray="5 4"/>${T(160,14,"garis normal",{s:12})}<line x1="${ix}" y1="${iy}" x2="${cx}" y2="${cy}" stroke="#ffc83d" stroke-width="4"/><line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="#7cc4ff" stroke-width="4" stroke-dasharray="8 5"/>${T(ix-6,iy-6,ai+"°",{c:"#ffc83d",a:"end"})}${T(rx+6,ry-6,"?",{c:"#7cc4ff",a:"start"})}`)};
 const one=()=>{if(i>=R.length)return qseq(a,a.$("arena").querySelector("#qz")||a.$("arena"),[["Hukum pantulan menyatakan bahawa…",["sudut tuju = sudut pantulan","sudut tuju = 90° − sudut pantulan","sudut pantulan sentiasa 45°"],"Kedua-dua sudut diukur dari garis normal."]],k=>a.done(ok+k,R.length+1));
  a.prog(i/(R.length+1)*100);const ai=R[i];
  a.A(`<h2>Cermin satah (${i+1}/${R.length})</h2><div class="lab"><div class="task">Sudut tuju ialah ${ai}°. Gerakkan sinar biru supaya menjadi sinar pantulan yang betul.</div><div class="labfig" id="pic">${pic(ai,10)}</div><div class="ctl"><label for="rr">Sinar pantulan</label><input type="range" id="rr" min="0" max="85" step="1" value="10"><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div><div id="qz"></div></div>`);
  a.$("rr").addEventListener("input",()=>a.$("pic").innerHTML=pic(ai,+a.$("rr").value));
  a.$("ck").addEventListener("click",()=>{const v=+a.$("rr").value,good=Math.abs(v-ai)<=3;if(good)ok++;a.award(good);a.$("ck").disabled=true;a.$("rr").disabled=true;a.$("pic").innerHTML=pic(ai,ai);
   a.$("fb").innerHTML=fb(good,`Sudut pantulan sepatutnya ${ai}°, sama dengan sudut tuju. Sinar kamu ${v}°.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.warna={t:"Makmal: Campur Warna Cahaya",d:"Hidupkan lampu merah, hijau, biru",run(a){
 const NM={"100":"merah","010":"hijau","001":"biru","110":"kuning","011":"sian","101":"magenta","111":"putih","000":"hitam (tiada cahaya)"};
 const K=a.shuf([["kuning","110"],["sian","011"],["magenta","101"],["putih","111"]]);let i=0,ok=0;const on=[0,0,0];
 const pic=()=>svg(320,190,`<rect x="20" y="10" width="280" height="170" rx="12" fill="#000"/><g style="mix-blend-mode:screen">${on[0]?`<circle cx="130" cy="80" r="55" fill="#ff0000" style="mix-blend-mode:screen"/>`:""}${on[1]?`<circle cx="190" cy="80" r="55" fill="#00ff00" style="mix-blend-mode:screen"/>`:""}${on[2]?`<circle cx="160" cy="125" r="55" fill="#0000ff" style="mix-blend-mode:screen"/>`:""}</g>`);
 const one=()=>{if(i>=K.length)return a.done(ok,K.length);a.prog(i/K.length*100);on[0]=on[1]=on[2]=0;
  a.A(`<h2>Campur warna cahaya (${i+1}/${K.length})</h2><div class="lab"><div class="task">Hasilkan cahaya <b>${K[i][0].toUpperCase()}</b> dengan menghidupkan lampu yang betul.</div><div class="labfig" id="pic">${pic()}</div>
  <div class="ctl" id="tg"><button class="toggle" data-k="0" aria-pressed="false">Lampu merah</button><button class="toggle" data-k="1" aria-pressed="false">Lampu hijau</button><button class="toggle" data-k="2" aria-pressed="false">Lampu biru</button><button class="btn" id="ck">SEMAK</button></div><p class="small" id="nm">Warna di tengah: hitam (tiada cahaya)</p><div id="fb"></div></div>`);
  a.$("tg").addEventListener("click",e=>{const b=e.target.closest(".toggle");if(!b||b.disabled)return;const k=+b.dataset.k;on[k]=on[k]?0:1;b.setAttribute("aria-pressed",!!on[k]);a.$("pic").innerHTML=pic();a.$("nm").textContent="Warna di tengah: "+NM[on.join("")]});
  a.$("ck").addEventListener("click",()=>{const good=on.join("")===K[i][1];if(good)ok++;a.award(good);a.$("tg").querySelectorAll("button").forEach(x=>x.disabled=true);
   const need=K[i][1].split("").map((v,k)=>v==="1"?["merah","hijau","biru"][k]:null).filter(Boolean).join(" + ");
   a.$("fb").innerHTML=fb(good,`${K[i][0][0].toUpperCase()+K[i][0].slice(1)} = ${need}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

/* ===================== MATEMATIK ===================== */
G.garisNombor={t:"Permainan: Garis Nombor",d:"Letakkan nombor pada garis nombor",run(a){
 const V=a.shuf([["−3",-3],["−1/2",-.5],["3/4",.75],["−2.5",-2.5],["1.5",1.5],["−1 1/4",-1.25]]).slice(0,5);let i=0,ok=0;
 const X=v=>40+(v+5)*28;
 const pic=v=>svg(360,110,`<line x1="30" y1="60" x2="330" y2="60" stroke="#fff" stroke-width="3"/>${[...Array(11)].map((_,k)=>{const n=k-5;return `<line x1="${X(n)}" y1="50" x2="${X(n)}" y2="70" stroke="#fff" stroke-width="2"/>${T(X(n),92,n<0?"−"+(-n):n)}`}).join("")}${[...Array(10)].map((_,k)=>`<line x1="${X(k-5+.5)}" y1="55" x2="${X(k-5+.5)}" y2="65" stroke="#a9b8e6"/>`).join("")}<path d="M${X(v)} 44l-9-16h18z" fill="#ffc83d" stroke="#fff"/>`);
 const one=()=>{if(i>=V.length)return a.done(ok,V.length);a.prog(i/V.length*100);
  a.A(`<h2>Garis nombor (${i+1}/${V.length})</h2><div class="lab"><div class="task">Gerakkan penanda kuning ke <b>${V[i][0]}</b>.</div><div class="labfig" id="pic">${pic(0)}</div><div class="ctl"><input type="range" id="nv" min="-5" max="5" step="0.25" value="0" aria-label="Kedudukan penanda"><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div></div>`);
  a.$("nv").addEventListener("input",()=>a.$("pic").innerHTML=pic(+a.$("nv").value));
  a.$("ck").addEventListener("click",()=>{const v=+a.$("nv").value,good=Math.abs(v-V[i][1])<.13;if(good)ok++;a.award(good);a.$("ck").disabled=true;a.$("nv").disabled=true;
   a.$("fb").innerHTML=fb(good,`${V[i][0]} = ${String(V[i][1]).replace("-","−")}. ${V[i][1]<0?"Nombor negatif berada di sebelah kiri sifar.":"Nombor positif berada di sebelah kanan sifar."}`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.neraca={t:"Permainan: Neraca Persamaan",d:"Imbangkan neraca untuk mencari x",run(a){
 const L=[0,1,2].map(()=>{const p=2+Math.floor(Math.random()*4),x=2+Math.floor(Math.random()*8),b=1+Math.floor(Math.random()*9);return {p,x,b,c:p*x+b}});let i=0,ok=0;
 const eqs=s=>`${s.p===1?"":s.p}x${s.b?` + ${s.b}`:""} = ${s.c}`;
 const pic=s=>{const xs=[...Array(Math.min(s.p,6))].map((_,k)=>`<rect x="${30+k*26}" y="70" width="22" height="22" rx="4" fill="#ffc83d" stroke="#fff"/>${T(41+k*26,86,"x",{c:"#2a1a00",s:13})}`).join(""),us=[...Array(Math.min(s.b,9))].map((_,k)=>`<circle cx="${40+(k%5)*18}" cy="${110+Math.floor(k/5)*18}" r="7" fill="#7cc4ff"/>`).join("");
  return svg(360,190,`<path d="M180 160v-90M140 175h80" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M20 140h150M190 140h150" stroke="#ffc83d" stroke-width="5"/>${xs}${us}${T(265,110,s.c,{s:34,c:"#7cc4ff"})}${T(95,170,"kiri",{c:"#a9b8e6",s:12})}${T(265,170,"kanan",{c:"#a9b8e6",s:12})}`)};
 const one=()=>{if(i>=L.length)return a.done(ok,L.length);a.prog(i/L.length*100);const s={...L[i]};let steps=0,mist=0;
  const draw=(msg)=>{a.A(`<h2>Neraca persamaan (${i+1}/${L.length})</h2><div class="lab"><div class="task">Selesaikan <b style="font-size:22px">${eqs(L[i])}</b>. Pilih operasi yang sama untuk kedua-dua belah sehingga tinggal x seorang diri.</div><div class="labfig">${pic(s)}</div>
   <p class="t" style="font-size:24px;text-align:center">${eqs(s)}</p><div class="ctl" id="op">${s.b?`<button class="ch" data-o="sub">Tolak ${s.b} daripada kedua-dua belah</button><button class="ch" data-o="add">Tambah ${s.b} kepada kedua-dua belah</button>`:""}${s.p>1?`<button class="ch" data-o="div">Bahagi kedua-dua belah dengan ${s.p}</button>`:""}</div><div id="fb">${msg||""}</div></div>`);
   a.$("op").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b)return;const o=b.dataset.o;steps++;
    if(o==="sub"){s.c-=s.b;s.b=0;a.snd("ok")}else if(o==="add"){s.c+=s.b;s.b*=2;mist++;a.snd("no");return draw(`<div class="fb no"><b>Neraca masih seimbang, tetapi x makin jauh.</b><div>Untuk menyingkirkan + ${s.b/2}, kita perlu menolak, bukan menambah.</div></div>`)}
    else if(o==="div"){if(s.b){mist++;a.snd("no");return draw(`<div class="fb no"><b>Asingkan sebutan x dahulu.</b><div>Singkirkan nombor yang ditambah pada x sebelum membahagi.</div></div>`)}s.c=s.c/s.p;s.p=1;a.snd("ok")}
    if(s.p===1&&!s.b){const good=mist===0;if(good)ok++;a.award(good);a.A(`<h2>Neraca seimbang!</h2><div class="lab"><div class="labfig">${pic(s)}</div><p class="t" style="font-size:28px;text-align:center">x = ${s.c}</p>${fb(good,good?"Sempurna: 2 langkah tanpa kesilapan.":`Jawapan betul, tetapi ada ${mist} langkah yang tidak membantu. Cuba tolak dahulu, kemudian bahagi.`,i===L.length-1?"SELESAI":"PERSAMAAN SETERUSNYA")}</div>`);a.$("gnx").addEventListener("click",()=>{i++;one()})}
    else draw()})};draw()};one()}};

G.ketaksamaan={t:"Permainan: Lukis Ketaksamaan",d:"Pilih bulatan dan arah pada garis nombor",run(a){
 const K=a.shuf([["x > 1",1,"k","r"],["x ≤ −2",-2,"p","l"],["x ≥ 0",0,"p","r"],["x < 3",3,"k","l"]]);let i=0,ok=0;const st={v:0,c:"k",d:"r"};
 const one=()=>{if(i>=K.length)return a.done(ok,K.length);a.prog(i/K.length*100);st.v=0;st.c="k";st.d="r";
  const draw=()=>{a.$("pic").innerHTML=a.fig.gnK([String(st.v),st.c,st.d]);a.$("vv").textContent=String(st.v).replace("-","−");a.$("bc").textContent=st.c==="p"?"Bulatan penuh ●":"Bulatan kosong ○";a.$("bd").textContent=st.d==="r"?"Arah kanan →":"← Arah kiri"};
  a.A(`<h2>Lukis ketaksamaan (${i+1}/${K.length})</h2><div class="lab"><div class="task">Wakilkan <b style="font-size:22px">${K[i][0]}</b> pada garis nombor.</div><div class="labfig" id="pic"></div>
  <div class="ctl"><label for="pv">Kedudukan</label><input type="range" id="pv" min="-3" max="4" step="1" value="0"><span class="val" id="vv">0</span></div><div class="ctl"><button class="toggle" id="bc"></button><button class="toggle" id="bd"></button><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div></div>`);
  a.$("pv").addEventListener("input",()=>{st.v=+a.$("pv").value;draw()});a.$("bc").addEventListener("click",()=>{st.c=st.c==="p"?"k":"p";draw()});a.$("bd").addEventListener("click",()=>{st.d=st.d==="r"?"l":"r";draw()});draw();
  a.$("ck").addEventListener("click",()=>{const [,v,c,d]=K[i],good=st.v===v&&st.c===c&&st.d===d;if(good)ok++;a.award(good);a.$("ck").disabled=true;
   a.$("fb").innerHTML=fb(good,`${K[i][0]}: bulatan ${c==="p"?"penuh (nilai termasuk)":"kosong (nilai tidak termasuk)"} di ${String(v).replace("-","−")}, anak panah ke ${d==="r"?"kanan":"kiri"}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.sudut={t:"Permainan: Protraktor",d:"Bina sudut menggunakan protraktor",run(a){
 const R=a.shuf([35,70,90,125,150,160,45,110]).slice(0,4);let i=0,ok=0;
 const kind=d=>d<90?"sudut tirus":d===90?"sudut tegak":"sudut cakah";
 const pic=d=>{const rad=x=>x*Math.PI/180,cx=180,cy=170,R0=140;let tk="";for(let k=0;k<=180;k+=10){const x1=cx+R0*Math.cos(rad(k)),y1=cy-R0*Math.sin(rad(k)),x2=cx+(R0-(k%30?8:16))*Math.cos(rad(k)),y2=cy-(R0-(k%30?8:16))*Math.sin(rad(k));tk+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2a1a00" stroke-width="2"/>`;if(k%30===0)tk+=T(cx+(R0-30)*Math.cos(rad(k)),cy-(R0-30)*Math.sin(rad(k))+5,k,{c:"#2a1a00",s:12})}
  return svg(360,190,`<path d="M${cx-R0} ${cy}A${R0} ${R0} 0 0 1 ${cx+R0} ${cy}z" fill="rgba(255,200,61,.85)" stroke="#fff" stroke-width="2"/>${tk}<line x1="${cx}" y1="${cy}" x2="${cx+R0+10}" y2="${cy}" stroke="#04103a" stroke-width="5"/><line x1="${cx}" y1="${cy}" x2="${cx+(R0+10)*Math.cos(rad(d))}" y2="${cy-(R0+10)*Math.sin(rad(d))}" stroke="#ff4f6d" stroke-width="5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="#04103a"/>`)};
 const one=()=>{if(i>=R.length)return a.done(ok,R.length);a.prog(i/R.length*100);
  a.A(`<h2>Protraktor (${i+1}/${R.length})</h2><div class="lab"><div class="task">Putar lengan merah untuk membina sudut <b style="font-size:22px">${R[i]}°</b>. Baca skala pada protraktor.</div><div class="labfig" id="pic">${pic(20)}</div><div class="ctl"><label for="ag">Putar</label><input type="range" id="ag" min="0" max="180" step="1" value="20"><button class="btn" id="ck">SEMAK</button></div><div id="fb"></div></div>`);
  a.$("ag").addEventListener("input",()=>a.$("pic").innerHTML=pic(+a.$("ag").value));
  a.$("ck").addEventListener("click",()=>{const v=+a.$("ag").value,good=Math.abs(v-R[i])<=2;if(good)ok++;a.award(good);a.$("ck").disabled=true;a.$("ag").disabled=true;
   a.$("fb").innerHTML=fb(good,`Sudut kamu ${v}°. Sasaran ${R[i]}° ialah ${kind(R[i])}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.luasGrid={t:"Permainan: Pembina Segi Empat",d:"Bina segi empat tepat ikut luas dan perimeter",run(a){
 const K=a.shuf([[24,20],[36,24],[18,22],[12,14]]).slice(0,3);let i=0,ok=0;
 const pic=(p,l)=>{let g="";for(let x=0;x<=12;x++)g+=`<line x1="${20+x*24}" y1="10" x2="${20+x*24}" y2="298" stroke="rgba(255,255,255,.12)"/>`;for(let y=0;y<=12;y++)g+=`<line x1="20" y1="${10+y*24}" x2="308" y2="${10+y*24}" stroke="rgba(255,255,255,.12)"/>`;
  return svg(330,310,g+`<rect x="20" y="${10+(12-l)*24}" width="${p*24}" height="${l*24}" fill="rgba(255,200,61,.45)" stroke="#ffc83d" stroke-width="3"/>`)};
 const one=()=>{if(i>=K.length)return a.done(ok,K.length);a.prog(i/K.length*100);const [A0,P0]=K[i];
  a.A(`<h2>Pembina segi empat (${i+1}/${K.length})</h2><div class="lab"><div class="task">Bina segi empat tepat dengan <b>luas ${A0} cm²</b> dan <b>perimeter ${P0} cm</b>. Setiap petak = 1 cm.</div><div class="labfig" id="pic"></div>
  <div class="ctl"><label for="pp">Panjang</label><input type="range" id="pp" min="1" max="12" value="3"><span class="val" id="pv"></span></div><div class="ctl"><label for="ll">Lebar</label><input type="range" id="ll" min="1" max="12" value="2"><span class="val" id="lv"></span></div><p class="t" id="info" style="font-size:18px"></p><button class="btn" id="ck">SEMAK</button><div id="fb"></div></div>`);
  const draw=()=>{const p=+a.$("pp").value,l=+a.$("ll").value;a.$("pv").textContent=p+" cm";a.$("lv").textContent=l+" cm";a.$("pic").innerHTML=pic(p,l);a.$("info").textContent=`Luas = ${p} × ${l} = ${p*l} cm² · Perimeter = 2(${p} + ${l}) = ${2*(p+l)} cm`};
  a.$("pp").addEventListener("input",draw);a.$("ll").addEventListener("input",draw);draw();
  a.$("ck").addEventListener("click",()=>{const p=+a.$("pp").value,l=+a.$("ll").value,good=p*l===A0&&2*(p+l)===P0;if(good)ok++;a.award(good);a.$("ck").disabled=true;
   let s=null;for(let x=1;x<=12;x++)for(let y=1;y<=12;y++)if(!s&&x*y===A0&&2*(x+y)===P0)s=[x,y];a.$("fb").innerHTML=fb(good,`Satu jawapan: ${s[0]} cm × ${s[1]} cm.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

G.pythagoras={t:"Permainan: Pembina Pythagoras",d:"Cari sisi yang memberi hipotenus nombor bulat",run(a){
 const K=a.shuf([5,10,13,15]).slice(0,3);let i=0,ok=0;
 const pic=(x,y)=>{const s=11,c=Math.sqrt(x*x+y*y);return svg(330,220,`<path d="M30 200H${30+x*s}V${200-y*s}z" fill="rgba(124,196,255,.25)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M${30+x*s-12} 200v-12h12" fill="none" stroke="#fff" stroke-width="2"/>${T(30+x*s/2,216,"a = "+x)}${T(36+x*s,200-y*s/2,"b = "+y,{a:"start"})}${T(30+x*s/2-14,200-y*s/2-8,"c = "+(Number.isInteger(c)?c:c.toFixed(2)),{c:"#ffc83d",a:"end"})}`)};
 const one=()=>{if(i>=K.length)return a.done(ok,K.length);a.prog(i/K.length*100);
  a.A(`<h2>Pembina Pythagoras (${i+1}/${K.length})</h2><div class="lab"><div class="task">Pilih panjang a dan b supaya hipotenus c tepat <b>${K[i]}</b>. Ingat: c² = a² + b².</div><div class="labfig" id="pic"></div>
  <div class="ctl"><label for="xa">a</label><input type="range" id="xa" min="1" max="15" value="2"></div><div class="ctl"><label for="xb">b</label><input type="range" id="xb" min="1" max="15" value="2"></div><button class="btn" id="ck">SEMAK</button><div id="fb"></div></div>`);
  const draw=()=>a.$("pic").innerHTML=pic(+a.$("xa").value,+a.$("xb").value);a.$("xa").addEventListener("input",draw);a.$("xb").addEventListener("input",draw);draw();
  a.$("ck").addEventListener("click",()=>{const x=+a.$("xa").value,y=+a.$("xb").value,good=x*x+y*y===K[i]*K[i];if(good)ok++;a.award(good);a.$("ck").disabled=true;
   const sol={5:"3 dan 4",10:"6 dan 8",13:"5 dan 12",15:"9 dan 12"}[K[i]];a.$("fb").innerHTML=fb(good,`${x}² + ${y}² = ${x*x+y*y}, manakala ${K[i]}² = ${K[i]*K[i]}. Satu jawapan: ${sol}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}};

window.GAMES=G;
})();
