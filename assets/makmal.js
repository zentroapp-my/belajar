/* Makmal Maya: eksperimen interaktif ikut langkah penyiasatan saintifik */
(function(){
const EKS=window.EKS=window.EKS||{};
const STG=["Masalah","Hipotesis","Pemboleh ubah","Radas","Prosedur","Eksperimen","Kesimpulan"];
const WHY=["Saintis bermula dengan SOALAN. Apa sebenarnya yang kita mahu tahu?","Hipotesis ialah ramalan bijak yang boleh diuji: kaitan antara apa yang kita ubah dengan apa yang kita perhati.","Ujian adil: ubah SATU perkara sahaja, perhati satu perkara, dan tetapkan yang lain sama.","Pilih radas yang betul supaya eksperimen selamat dan tepat.","Langkah yang tersusun memastikan eksperimen boleh diulang oleh orang lain.","Jalankan eksperimen, ukur dengan teliti dan rekod data dalam jadual.","Data ditafsir untuk menjawab soalan dan menguji hipotesis."];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" fill="${o.c||"#fff"}" font-family="Nunito,sans-serif" font-weight="${o.w||800}" font-size="${o.s||13}" text-anchor="${o.a||"middle"}">${E(s)}</text>`;
const fmt=(v,dp)=>dp?(+v).toFixed(dp):String(Math.round(v));

/* ---------- alat pengukur ---------- */
const INST={
 jamRandik(v,run,o){const s=Math.floor(v),m=Math.floor(s/60),ds=o&&o.dp?"."+Math.floor((v*10)%10):"";return `<svg viewBox="0 0 120 120" class="mk-inst"><circle cx="60" cy="66" r="48" fill="#eef3ff" stroke="#9aa8d8" stroke-width="5"/><rect x="50" y="6" width="20" height="12" rx="3" fill="#9aa8d8"/><rect x="24" y="50" width="72" height="32" rx="6" fill="#0b1440"/><text x="60" y="74" fill="#7cf0c0" font-family="Chakra Petch,monospace" font-size="${ds?17:22}" font-weight="700" text-anchor="middle">${String(m).padStart(2,"0")}:${String(s%60).padStart(2,"0")}${ds}</text>${T(60,100,run?"berjalan…":"jam randik",{s:10,c:"#3a4a80"})}</svg>`},
 pembaris(v,_,o){const mx=o.max||35,H=200,y0=210,px=H/mx;let tk="";for(let i=0;i<=mx;i++){const y=y0-i*px,b=i%5===0;tk+=`<path d="M30 ${y}h${b?16:9}" stroke="#3a2a10" stroke-width="${b?2:1}"/>${b?T(56,y+4,i,{s:10,c:"#3a2a10",a:"start"}):""}`}
  const top=y0-v*px;return `<svg viewBox="0 0 160 230" class="mk-inst"><rect x="28" y="${y0-H-6}" width="46" height="${H+12}" fill="#f5d27a" stroke="#a87a1a"/>${tk}<rect x="96" y="${top}" width="30" height="${v*px}" fill="#1b2140"/>${T(111,y0+16,"bayang",{s:10})}<path d="M76 ${top}h18" stroke="#ff4f6d" stroke-width="2" stroke-dasharray="3 2"/>${T(80,224,"cm",{s:10,c:"#3a2a10"})}</svg>`},
 termometer(v,_,o){const mn=o.min||0,mx=o.max||100,y0=200,H=170,px=H/(mx-mn);let tk="";for(let t=mn;t<=mx;t+=o.step||5){const y=y0-(t-mn)*px,b=(t-mn)%((o.step||5)*2)===0;tk+=`<path d="M56 ${y}h${b?14:8}" stroke="#0b1440" stroke-width="${b?2:1}"/>${b?T(78,y+4,t,{s:10,c:"#0b1440",a:"start"}):""}`}
  const y=y0-(Math.max(mn,Math.min(mx,v))-mn)*px;return `<svg viewBox="0 0 120 230" class="mk-inst"><rect x="34" y="16" width="70" height="200" rx="10" fill="#eef3ff" stroke="#9aa8d8" stroke-width="3"/>${tk}<rect x="44" y="24" width="8" height="${y0-24}" rx="4" fill="#d8dff2"/><rect x="44" y="${y}" width="8" height="${y0-y+6}" fill="#ff4f6d"/><circle cx="48" cy="${y0+8}" r="9" fill="#ff4f6d"/>${T(69,228,"°C",{s:11,c:"#fff"})}</svg>`},
 digital(v,run,o){return `<svg viewBox="0 0 120 120" class="mk-inst"><rect x="6" y="18" width="108" height="84" rx="12" fill="#1b2140" stroke="#9aa8d8" stroke-width="4"/>${T(60,40,o.label||"",{s:10,c:"#a9b8e6"})}<rect x="16" y="48" width="88" height="34" rx="6" fill="#0b1440"/><text x="60" y="73" fill="#7cf0c0" font-family="Chakra Petch,monospace" font-size="24" font-weight="700" text-anchor="middle">${run?"…":Math.round(v)}</text>${T(60,96,o.unit||"",{s:10,c:"#a9b8e6"})}</svg>`},
 neracaSpring(v,_,o){const mx=o.max||6,y0=30,H=170,px=H/mx;let tk="";for(let i=0;i<=mx*2;i++){const val=i/2,y=y0+val*px,b=i%2===0;tk+=`<path d="M48 ${y}h${b?14:8}" stroke="#0b1440" stroke-width="${b?2:1}"/>${b?T(40,y+4,val,{s:11,c:"#0b1440",a:"end"}):""}`}
  const y=y0+v*px;return `<svg viewBox="0 0 120 230" class="mk-inst"><rect x="20" y="16" width="70" height="200" rx="10" fill="#eef3ff" stroke="#9aa8d8" stroke-width="3"/>${tk}<path d="M75 ${y0}v${v*px}" stroke="#9aa8d8" stroke-width="3"/><path d="M62 ${y}l14-6v12z" fill="#ff4f6d"/>${T(55,228,"newton (N)",{s:10,c:"#fff"})}</svg>`}
};

/* ---------- graf ---------- */
function graf(ex,rows){const W=360,H=220,L=50,B=180,R=W-16,Tp=20,ys=rows.map(r=>+r.y),st=[.5,1,2,5,10,20,50,100].find(x=>x*4>=Math.max(...ys)*1.05)||100,mx=st*4,n=rows.length,line=ex.graf==="garis";
 const X=i=>L+(i+.5)*(R-L)/n,Y=v=>B-(v/mx)*(B-Tp);let g=`<path d="M${L} ${Tp-6}V${B}H${R}" stroke="#fff" stroke-width="2" fill="none"/>`;
 for(let k=0;k<=4;k++){const v=mx*k/4;g+=`<path d="M${L-4} ${Y(v)}H${R}" stroke="rgba(255,255,255,.12)"/>${T(L-8,Y(v)+4,fmt(v,st<1?1:0),{s:10,a:"end"})}`}
 rows.forEach((r,i)=>{g+=T(X(i),B+16,r.x,{s:10});if(!line)g+=`<rect class="mk-bar" style="animation-delay:${i*.15}s" x="${X(i)-18}" y="${Y(r.y)}" width="36" height="${B-Y(r.y)}" rx="4" fill="${ex.c||"#2ee59d"}"/>`});
 if(line)g+=`<path class="mk-ln" d="${rows.map((r,i)=>(i?"L":"M")+X(i)+" "+Y(r.y)).join("")}" stroke="${ex.c||"#2ee59d"}" stroke-width="4" fill="none"/>`+rows.map((r,i)=>`<circle cx="${X(i)}" cy="${Y(r.y)}" r="6" fill="#ffc83d" stroke="#0b1440" stroke-width="2"/>`).join("");
 g+=T((L+R)/2,H-4,ex.mv.n,{s:11,c:"#ffc83d"})+`<text transform="translate(14 ${(Tp+B)/2}) rotate(-90)" fill="#ffc83d" font-family="Nunito,sans-serif" font-weight="800" font-size="11" text-anchor="middle">${E(ex.rv.n+(ex.rv.u?" ("+ex.rv.u+")":""))}</text>`;
 return `<svg viewBox="0 0 ${W} ${H}" class="mk-graf">${g}</svg>`}

/* ---------- enjin ---------- */
function run(id,a){const ex=EKS[id];if(!ex){a.A("<p>Eksperimen tidak dijumpai.</p>");return}
 let stg=0,ok=0,tot=0,first=true;const data={},truth={};
 ex.mv.v.forEach(v=>{truth[v.k]=ex.hasil(v)});
 const head=()=>`<div class="mk-top"><div class="mk-tt"><span class="mk-badge">MAKMAL MAYA</span><b>${E(ex.t)}</b></div><ol class="mk-steps">${STG.map((s,i)=>`<li class="${i<stg?"ok":i===stg?"now":""}"><span>${i<stg?"✓":i+1}</span><em>${s}</em></li>`).join("")}</ol></div>`;
 const why=()=>`<p class="mk-why"><b>Kenapa langkah ini?</b> ${WHY[stg]}</p>`;
 const say=(t,btn)=>{if(window.sayMs)window.sayMs(t,btn)};
 const score=good=>{tot++;if(good)ok++};
 const next=()=>{stg++;a.prog(stg/STG.length*100);step()};
 const fb=(el,good,txt)=>{el.className="mk-fb "+(good?"ok":"no");el.innerHTML=txt;el.hidden=false;a.snd(good?"ok":"no")};

 function choose(title,prompt,opts,expl,done){first=true;const o=sh(opts.map((t,i)=>({t,c:i===0})));
  a.A(`${head()}<section class="mk-card"><h2>${E(title)}</h2>${why()}<p class="mk-q">${prompt}</p><div class="mk-opts">${o.map((x,i)=>`<button class="mk-op" data-i="${i}">${E(x.t)}</button>`).join("")}</div><div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkN" hidden>TERUSKAN</button></section>`);
  a.$("arena").querySelector(".mk-opts").addEventListener("click",e=>{const b=e.target.closest(".mk-op");if(!b||b.disabled)return;const x=o[+b.dataset.i];
   if(x.c){score(first);b.classList.add("ok");a.$("arena").querySelectorAll(".mk-op").forEach(y=>y.disabled=true);fb(a.$("mkF"),true,expl);a.$("mkN").hidden=false;a.$("mkN").focus()}
   else{first=false;b.classList.add("no");b.disabled=true;fb(a.$("mkF"),false,"Belum tepat. Baca semula soalan dan cuba lagi.")}});
  a.$("mkN").addEventListener("click",done||next)}

 function intro(){a.A(`<section class="mk-card mk-intro"><span class="mk-badge">MAKMAL MAYA</span><h2>${E(ex.t)}</h2><div class="mk-story">${ex.svgIntro||""}<p id="mkStory">${ex.cerita}</p></div><p class="mk-aim"><b>Tujuan:</b> ${E(ex.tujuan)}</p><div class="mk-row"><button class="btn mk-go" id="mkS">MASUK MAKMAL</button><button class="mk-say" id="mkSay">🔊 Dengar</button></div><p class="mk-safe">⚠ Ini makmal maya. Di sekolah, ikut arahan guru dan peraturan bilik sains.</p></section>`);
  a.$("mkSay").addEventListener("click",e=>say(ex.cerita.replace(/<[^>]+>/g,"")+" Tujuan: "+ex.tujuan,e.currentTarget));a.$("mkS").addEventListener("click",()=>{a.prog(0);step()})}

 function pu(){first=true;const L=["Dimanipulasikan","Bergerak balas","Dimalarkan"],items=sh([[ex.mv.n,0],[ex.rv.n,1],...ex.malar.map(m=>[m,2])]),pick={};
  a.A(`${head()}<section class="mk-card"><h2>Kenal pasti pemboleh ubah</h2>${why()}<p class="mk-q">Pilih jenis setiap pemboleh ubah.</p><div class="mk-pu">${items.map(([n],i)=>`<div class="mk-pr" data-i="${i}"><span>${E(n)}</span><div>${L.map((l,k)=>`<button data-k="${k}">${l}</button>`).join("")}</div></div>`).join("")}</div><div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkC">SEMAK</button></section>`);
  const box=a.$("arena").querySelector(".mk-pu");
  box.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const r=b.closest(".mk-pr");pick[r.dataset.i]=+b.dataset.k;r.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));r.classList.remove("no")});
  a.$("mkC").addEventListener("click",()=>{if(a.$("mkC").dataset.done)return next();let bad=0;items.forEach((it,i)=>{const r=box.querySelector(`[data-i="${i}"]`),g=pick[i]===it[1];r.classList.toggle("no",!g);r.classList.toggle("ok",g);if(!g)bad++});
   if(bad){first=false;fb(a.$("mkF"),false,`${bad} belum tepat. Petua: yang <b>diubah</b> = dimanipulasikan, yang <b>diukur atau diperhati</b> = bergerak balas, yang <b>ditetapkan sama</b> = dimalarkan.`)}
   else{score(first);fb(a.$("mkF"),true,`Tepat! Kita ubah <b>${E(ex.mv.n)}</b>, kita ukur <b>${E(ex.rv.n)}</b>, dan yang lain kekal sama supaya ujian adil.`);a.$("mkC").textContent="TERUSKAN";a.$("mkC").dataset.done=1}})}

 function radas(){first=true;const all=sh([...ex.radas.map(n=>[n,1]),...ex.bukan.map(n=>[n,0])]),on=new Set();
  a.A(`${head()}<section class="mk-card"><h2>Sediakan radas dan bahan</h2>${why()}<p class="mk-q">Pilih <b>semua</b> radas dan bahan yang diperlukan. Jangan ambil yang tidak berkaitan.</p><div class="mk-tray">${all.map(([n],i)=>`<button class="mk-it" data-i="${i}">${E(n)}</button>`).join("")}</div><div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkC">SEMAK</button></section>`);
  const tr=a.$("arena").querySelector(".mk-tray");tr.addEventListener("click",e=>{const b=e.target.closest(".mk-it");if(!b)return;const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);b.classList.toggle("on");b.classList.remove("no")});
  a.$("mkC").addEventListener("click",()=>{if(a.$("mkC").dataset.done)return next();let miss=0,extra=0;all.forEach(([n,need],i)=>{const b=tr.querySelector(`[data-i="${i}"]`);if(need&&!on.has(i))miss++;if(!need&&on.has(i)){extra++;b.classList.add("no")}});
   if(miss||extra){first=false;fb(a.$("mkF"),false,`${miss?`Masih ada ${miss} radas yang belum diambil. `:""}${extra?`${extra} radas tidak diperlukan (bertanda merah).`:""}`)}
   else{score(first);tr.querySelectorAll(".mk-it").forEach((b,i)=>{if(all[i][1])b.classList.add("ok");else b.classList.add("off")});fb(a.$("mkF"),true,"Lengkap! Semua radas sudah tersedia di meja.");a.$("mkC").textContent="TERUSKAN";a.$("mkC").dataset.done=1}})}

 function prosedur(){first=true;const P=ex.prosedur,o=sh(P.map((t,i)=>({t,i})));let k=0;
  a.A(`${head()}<section class="mk-card"><h2>Susun langkah eksperimen</h2>${why()}<p class="mk-q">Tekan langkah mengikut urutan yang betul.</p><ol class="mk-done" id="mkD"></ol><div class="mk-opts">${o.map((x,j)=>`<button class="mk-op" data-j="${j}">${E(x.t)}</button>`).join("")}</div><div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkN" hidden>TERUSKAN</button></section>`);
  a.$("arena").querySelector(".mk-opts").addEventListener("click",e=>{const b=e.target.closest(".mk-op");if(!b||b.disabled)return;const x=o[+b.dataset.j];
   if(x.i===k){k++;b.disabled=true;b.classList.add("gone");a.$("mkD").insertAdjacentHTML("beforeend",`<li>${E(x.t)}</li>`);a.snd("ok");if(k===P.length){score(first);fb(a.$("mkF"),true,"Prosedur lengkap! Sekarang kita jalankan eksperimen.");a.$("mkN").hidden=false}}
   else{first=false;b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),400);fb(a.$("mkF"),false,"Bukan langkah ini lagi. Fikir: apa perlu dibuat dahulu?")}});
  a.$("mkN").addEventListener("click",next)}

 function jalankan(){let cur=null,busy=false;const V=ex.mv.v,dp=ex.rv.dp||0;first=true;let mistakes=0;
  a.A(`${head()}<section class="mk-card mk-lab"><h2>Jalankan eksperimen</h2>${why()}<p class="mk-q">${ex.arahan}</p>
  <div class="mk-mv">${V.map(v=>`<button class="mk-v" data-k="${v.k}">${E(v.l)}</button>`).join("")}</div>
  <div class="mk-bench"><div class="mk-stage" id="mkStg"></div><div class="mk-side"><div id="mkIn"></div><button class="btn mk-go" id="mkRun" disabled>MULA</button></div></div>
  <div class="mk-rec" id="mkRec" hidden></div>
  <table class="mk-tab"><thead><tr><th>${E(ex.mv.n)}</th><th>${E(ex.rv.n)}${ex.rv.u?` (${E(ex.rv.u)})`:""}</th></tr></thead><tbody>${V.map(v=>`<tr data-k="${v.k}"><td>${E(v.l)}</td><td class="mk-cell">–</td></tr>`).join("")}</tbody></table>
  <div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkN" hidden>LIHAT DATA</button></section>`);
  const stg=a.$("mkStg"),inst=a.$("mkIn"),rec=a.$("mkRec");
  const showInst=(val,runing)=>{inst.innerHTML=ex.alat?INST[ex.alat.k](val,runing,ex.alat):""};
  const pickV=k=>{if(busy)return;cur=V.find(v=>v.k===k);a.$("arena").querySelectorAll(".mk-v").forEach(b=>b.classList.toggle("on",b.dataset.k===k));ex.lukis(stg,cur,0);showInst(0);a.$("mkRun").disabled=false;a.$("mkRun").textContent="MULA";rec.hidden=true};
  a.$("arena").querySelector(".mk-mv").addEventListener("click",e=>{const b=e.target.closest(".mk-v");if(b)pickV(b.dataset.k)});
  a.$("mkRun").addEventListener("click",()=>{if(!cur||busy)return;busy=true;a.$("mkRun").disabled=true;const dur=ex.masa||3500,t0=performance.now(),tv=truth[cur.k];
   const tick=now=>{if(!document.body.contains(stg))return;const t=Math.min(1,(now-t0)/dur);ex.lukis(stg,cur,t);if(ex.alat)showInst(ex.alat.live?ex.alat.live(t,tv):t*tv,t<1);if(t<1)requestAnimationFrame(tick);else{busy=false;askRead()}};requestAnimationFrame(tick)});
  function askRead(){const tv=truth[cur.k];
   if(ex.rv.pilih){rec.innerHTML=`<p><b>Pemerhatian:</b> ${E(ex.rv.soal)}</p><div class="mk-opts">${sh(ex.rv.pilih).map(p=>`<button class="mk-op" data-p="${E(p)}">${E(p)}</button>`).join("")}</div>`;rec.hidden=false;
    rec.querySelector(".mk-opts").addEventListener("click",e=>{const b=e.target.closest(".mk-op");if(!b)return;if(b.dataset.p===tv)save(tv);else{mistakes++;b.classList.add("no");b.disabled=true;a.snd("no")}})}
   else{rec.innerHTML=`<label><b>Baca alat pengukur.</b> ${E(ex.rv.n)} = <input id="mkVal" inputmode="decimal" autocomplete="off" placeholder="?"> ${E(ex.rv.u||"")}</label><button class="btn" id="mkSv">REKOD</button><span class="mk-hint" id="mkH"></span>`;rec.hidden=false;const inp=a.$("mkVal");inp.focus();
    const go=()=>{const x=parseFloat(inp.value.replace(",","."));if(isNaN(x))return;if(Math.abs(x-tv)<=(ex.rv.tol||0.5))save(+x.toFixed(dp));else{mistakes++;a.snd("no");a.$("mkH").textContent=x>tv?"Terlalu besar. Baca semula skala dengan teliti.":"Terlalu kecil. Baca semula skala dengan teliti."}};
    a.$("mkSv").addEventListener("click",go);inp.addEventListener("keydown",e=>{if(e.key==="Enter")go()})}}
  function save(val){data[cur.k]=val;const tr=a.$("arena").querySelector(`tr[data-k="${cur.k}"]`);tr.classList.add("ok");tr.querySelector(".mk-cell").textContent=ex.rv.pilih?val:fmt(val,dp);a.snd("ok");rec.hidden=true;
   a.$("arena").querySelector(`.mk-v[data-k="${cur.k}"]`).classList.add("ok");const left=V.filter(v=>data[v.k]==null);
   if(left.length){a.$("mkRun").disabled=true;fb(a.$("mkF"),true,`Data direkod. Sekarang pilih: <b>${E(left[0].l)}</b>.`)}else{score(mistakes===0);fb(a.$("mkF"),true,"Semua data sudah direkod dalam jadual. Syabas, saintis!");a.$("mkN").hidden=false;a.$("mkRun").hidden=true}}
  a.$("mkN").addEventListener("click",next);pickV(V[0].k)}

 function kesimpulan(){const rows=ex.mv.v.map(v=>({x:v.l,y:data[v.k]}));
  const tbl=ex.rv.pilih?`<table class="mk-tab"><tr><th>${E(ex.mv.n)}</th><th>${E(ex.rv.n)}</th></tr>${rows.map(r=>`<tr><td>${E(r.x)}</td><td>${E(r.y)}</td></tr>`).join("")}</table>`:graf(ex,rows);
  const q=[["Tafsir data",ex.tafsir],["Kesimpulan",ex.kesimpulan],["Hipotesis",[`Hipotesis diterima`,`Hipotesis ditolak`,`Tidak dapat diuji`]]];let i=0;
  const one=()=>{if(i>=q.length)return akhir();const [tt,opts]=q[i];first=true;const o=sh(opts.map((t,j)=>({t,c:j===0})));
   a.A(`${head()}<section class="mk-card"><h2>${tt}</h2>${i===0?why():""}<div class="mk-data">${tbl}</div>${i===2?`<p class="mk-q">Hipotesis kita: <i>${E(ex.hipotesis[0])}</i></p>`:""}<p class="mk-q">${i===0?"Apakah pola data ini?":i===1?"Apakah kesimpulan eksperimen ini?":"Adakah data menyokong hipotesis?"}</p><div class="mk-opts">${o.map((x,j)=>`<button class="mk-op" data-j="${j}">${E(x.t)}</button>`).join("")}</div><div class="mk-fb" id="mkF" hidden></div><button class="btn mk-go" id="mkN" hidden>TERUSKAN</button></section>`);
   a.$("arena").querySelector(".mk-opts").addEventListener("click",e=>{const b=e.target.closest(".mk-op");if(!b||b.disabled)return;const x=o[+b.dataset.j];
    if(x.c){score(first);b.classList.add("ok");a.$("arena").querySelectorAll(".mk-op").forEach(y=>y.disabled=true);fb(a.$("mkF"),true,i===2?"Ya! Data menyokong hipotesis, jadi hipotesis diterima.":"Tepat!");a.$("mkN").hidden=false}
    else{first=false;b.classList.add("no");b.disabled=true;fb(a.$("mkF"),false,"Lihat semula data dalam "+(ex.rv.pilih?"jadual.":"graf."))}});
   a.$("mkN").addEventListener("click",()=>{i++;one()})};one()}

 function akhir(){a.prog(100);a.A(`<section class="mk-card mk-intro"><span class="mk-badge">LAPORAN SAINTIS</span><h2>Kenapa jadi begitu?</h2><p class="mk-sci">${ex.sebab}</p><p class="mk-aim"><b>Dalam kehidupan:</b> ${ex.harian}</p><div class="mk-row"><button class="mk-say" id="mkSay">🔊 Dengar</button><button class="btn mk-go" id="mkEnd">SELESAI</button></div></section>`);
  a.$("mkSay").addEventListener("click",e=>say(ex.sebab.replace(/<[^>]+>/g,"")+" "+ex.harian,e.currentTarget));
  a.$("mkEnd").addEventListener("click",()=>{if(a.G)a.G.xp+=60;a.done(ok,tot)})}

 function step(){[()=>choose("Kenal pasti masalah",`Situasi: ${ex.situasi} Apakah pernyataan masalah yang paling sesuai?`,ex.masalah,"Betul! Pernyataan masalah ialah soalan yang mahu dijawab oleh eksperimen."),
  ()=>choose("Bina hipotesis","Pilih hipotesis yang paling sesuai untuk diuji.",ex.hipotesis,"Bagus! Hipotesis yang baik mengaitkan pemboleh ubah dimanipulasikan dengan pemboleh ubah bergerak balas."),
  pu,radas,prosedur,jalankan,kesimpulan][stg]()}
 intro()}

window.MAKMAL={run,INST,graf};

/* ===================== EKSPERIMEN ===================== */
const SV=(b)=>`<svg viewBox="0 0 400 240" class="mk-svg">${b}</svg>`;
const noise=(v,d)=>v+(Math.random()*2-1)*d;

/* Tahun 4 · Sifat Cahaya */
EKS.bayang={t:"Saiz Bayang-bayang",tahap:"Tahun 4",c:"#7cc4ff",
 cerita:"Malam itu ada persembahan wayang kulit di dewan. Ain perasan watak yang dekat dengan lampu kelihatan <b>sangat besar</b> di skrin, manakala watak yang jauh dari lampu kelihatan kecil. Kenapa ya?",
 tujuan:"Mengkaji hubungan antara jarak objek dari sumber cahaya dengan saiz bayang-bayang.",
 situasi:"Saiz bayang-bayang watak wayang kulit berubah apabila watak digerakkan.",
 masalah:["Bagaimanakah jarak objek dari sumber cahaya mempengaruhi saiz bayang-bayang?","Mengapakah wayang kulit menarik?","Apakah warna bayang-bayang?"],
 hipotesis:["Semakin dekat objek dengan sumber cahaya, semakin besar saiz bayang-bayang.","Bayang-bayang terbentuk pada waktu malam.","Semakin terang skrin, semakin besar bayang-bayang."],
 mv:{n:"Jarak objek dari lampu suluh",v:[{k:"10",l:"10 cm",d:10},{k:"20",l:"20 cm",d:20},{k:"30",l:"30 cm",d:30},{k:"40",l:"40 cm",d:40}]},
 rv:{n:"Tinggi bayang-bayang",u:"cm",dp:1,tol:0.6,step:0.5},malar:["Saiz objek","Jarak lampu suluh ke skrin","Lampu suluh yang sama"],
 radas:["Lampu suluh","Skrin putih","Objek legap (patung kadbod)","Pembaris meter","Pembaris 30 cm"],bukan:["Termometer","Magnet","Cermin satah"],
 prosedur:["Letakkan lampu suluh 60 cm dari skrin putih.","Letakkan patung kadbod 10 cm dari lampu suluh.","Gelapkan bilik dan nyalakan lampu suluh.","Ukur tinggi bayang-bayang pada skrin dan rekod.","Ulang langkah dengan jarak 20 cm, 30 cm dan 40 cm."],
 arahan:"Pilih jarak patung, tekan MULA untuk menyalakan lampu suluh, kemudian baca tinggi bayang-bayang pada pembaris.",
 hasil:v=>Math.round(5*60/v.d*2)/2,graf:"garis",
 alat:{k:"pembaris",max:35,live:(t,v)=>t<.6?0:v},masa:2200,
 lukis(el,v,t){const x=50+v.d*4.6,on=t>.15?Math.min(1,(t-.15)/.4):0,h=5*60/v.d,top=120-h*2.6;
  el.innerHTML=SV(`<rect width="400" height="240" fill="${on?"#11163a":"#1b2250"}"/><rect x="330" y="20" width="14" height="200" fill="#f2f6ff"/>${T(337,236,"skrin",{s:10})}
  <rect x="20" y="104" width="34" height="22" rx="4" fill="#ffc83d"/><path d="M54 104l10-6v34l-10-6z" fill="#e0a800"/>${T(37,150,"lampu",{s:10})}
  <g opacity="${on}"><path d="M64 115L330 ${top}V${120+h*1.2}z" fill="rgba(255,240,170,.18)"/><rect x="330" y="${top}" width="14" height="${120+h*1.2-top}" fill="#0b0f22" opacity="${Math.min(1,on*1.4)}"/></g>
  <g transform="translate(${x} 0)"><circle cx="0" cy="100" r="5" fill="#c97a3a"/><path d="M0 105v12M-6 109h12M0 117l-5 8M0 117l5 8" stroke="#c97a3a" stroke-width="3"/><path d="M0 130v60" stroke="#888" stroke-width="2"/></g>
  <path d="M60 205H${x}" stroke="#ffc83d" stroke-width="2" stroke-dasharray="4 3"/>${T((60+x)/2,222,v.l,{s:12,c:"#ffc83d"})}`)},
 tafsir:["Semakin jauh objek dari lampu suluh, semakin kecil bayang-bayang.","Semakin jauh objek dari lampu suluh, semakin besar bayang-bayang.","Saiz bayang-bayang tidak berubah."],
 kesimpulan:["Saiz bayang-bayang bergantung kepada jarak objek dari sumber cahaya: dekat, besar; jauh, kecil.","Bayang-bayang hanya terbentuk di skrin putih.","Lampu suluh menghasilkan bayang-bayang berwarna."],
 sebab:"Cahaya bergerak lurus. Objek yang dekat dengan lampu menghalang lebih banyak sinar cahaya yang mengembang, jadi kawasan gelap pada skrin menjadi besar. Apabila objek jauh, ia menghalang sedikit sahaja sinar, jadi bayang-bayang kecil.",
 harian:"Tok dalang wayang kulit menggerakkan patung lebih dekat ke lampu untuk menjadikan watak raksasa kelihatan besar dan menakutkan."};

/* Tahun 5 · Pengaratan */
EKS.karat={t:"Apa Menyebabkan Karat?",tahap:"Tahun 5",c:"#c2410c",
 cerita:"Basikal Saif yang ditinggalkan di luar rumah semasa musim hujan sudah berkarat. Tetapi basikal ayah yang disimpan di dalam stor masih berkilat. Adakah air sahaja yang menyebabkan karat? Atau udara juga?",
 tujuan:"Menentukan faktor yang menyebabkan besi berkarat.",
 situasi:"Paku besi di tempat berbeza berkarat pada kadar berbeza.",
 masalah:["Apakah faktor yang menyebabkan paku besi berkarat?","Berapakah harga paku besi?","Mengapakah basikal mempunyai dua roda?"],
 hipotesis:["Paku besi berkarat apabila terdedah kepada air dan udara.","Paku besi berkarat kerana warnanya kelabu.","Paku besi tidak pernah berkarat."],
 mv:{n:"Keadaan dalam tabung uji",v:[{k:"A",l:"A: air + udara",s:0},{k:"B",l:"B: air tanpa udara",s:1},{k:"C",l:"C: udara tanpa air",s:2}]},
 rv:{n:"Keadaan paku selepas 5 hari",pilih:["Berkarat","Tidak berkarat"],soal:"Selepas 5 hari, bagaimanakah keadaan paku?"},
 malar:["Jenis dan saiz paku besi","Tempoh eksperimen (5 hari)","Saiz tabung uji"],
 radas:["3 paku besi","3 tabung uji","Air suling","Air suling yang telah dididihkan","Minyak masak","Kalsium klorida kontang","Penyumbat getah"],bukan:["Magnet","Pembaris","Mentol"],
 prosedur:["Gosok 3 paku besi dengan kertas pasir supaya bersih.","Tabung A: masukkan paku dan sedikit air suling (terdedah kepada udara).","Tabung B: masukkan paku dalam air suling yang dididihkan, kemudian tuang lapisan minyak di atasnya.","Tabung C: masukkan paku dan kalsium klorida kontang, kemudian tutup dengan penyumbat getah.","Biarkan selama 5 hari dan perhatikan keadaan paku."],
 arahan:"Pilih tabung uji, tekan MULA untuk mempercepatkan masa 5 hari, kemudian rekod pemerhatian kamu.",
 hasil:v=>v.s===0?"Berkarat":"Tidak berkarat",masa:3000,
 lukis(el,v,t){const day=Math.min(5,Math.floor(t*5)+(t>0?1:0)),rust=v.s===0?t:0;
  const w=v.s===0?`<rect x="170" y="120" width="60" height="70" fill="rgba(124,196,255,.45)"/>`:v.s===1?`<rect x="170" y="90" width="60" height="100" fill="rgba(124,196,255,.45)"/><rect x="170" y="80" width="60" height="12" fill="#ffc83d"/>${T(290,90,"lapisan minyak",{s:10,c:"#ffc83d"})}${T(290,140,"air didih",{s:10,c:"#7cc4ff"})}`:`<rect x="170" y="160" width="60" height="30" fill="#e6ecfb"/>${T(290,178,"kalsium klorida",{s:10})}${T(290,192,"kontang",{s:10})}<rect x="166" y="22" width="68" height="14" rx="3" fill="#7a5a3a"/>`;
  el.innerHTML=SV(`<rect width="400" height="240" fill="#141a3e"/><path d="M168 30v160a32 32 0 0 0 64 0V30" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/>${w}
  <rect x="197" y="50" width="6" height="130" fill="rgb(${192-60*rust},${199-120*rust},${214-190*rust})"/><rect x="190" y="46" width="20" height="6" fill="#c0c7d6"/>
  ${rust>.4?[0,1,2,3,4].map(i=>`<circle cx="${196+i%2*8}" cy="${70+i*22}" r="${2+rust*2}" fill="#8a3a10"/>`).join(""):""}
  ${T(200,18,"Tabung "+v.k,{s:14,c:"#ffc83d"})}<g transform="translate(40 60)"><rect width="80" height="70" rx="8" fill="#fff"/><rect width="80" height="18" rx="6" fill="#ff4f6d"/>${T(40,13,"KALENDAR",{s:9})}<text x="40" y="58" fill="#0b1440" font-family="Nunito,sans-serif" font-weight="900" font-size="30" text-anchor="middle">${day}</text></g>${T(80,150,"hari",{s:11})}`)},
 tafsir:["Hanya paku dalam tabung A (air dan udara) berkarat.","Semua paku berkarat.","Hanya paku dalam tabung C berkarat."],
 kesimpulan:["Besi berkarat apabila terdedah kepada air dan udara serentak.","Besi berkarat apabila terdedah kepada udara sahaja.","Besi berkarat apabila terdedah kepada air sahaja."],
 sebab:"Karat terbentuk apabila besi bertindak balas dengan oksigen dalam udara dengan kehadiran air. Dalam tabung B, air yang dididihkan tiada udara dan minyak menghalang udara masuk. Dalam tabung C, kalsium klorida kontang menyerap wap air, jadi tiada air. Hanya tabung A ada kedua-duanya.",
 harian:"Sebab itu kita mengecat pagar besi, menyapu minyak pada rantai basikal, dan menyimpan basikal di tempat yang kering."};

/* Tahun 6 · Daya Geseran */
EKS.geseran={t:"Permukaan dan Daya Geseran",tahap:"Tahun 6",c:"#ffb800",
 cerita:"Saif menolak almari di atas lantai jubin dengan mudah. Tetapi apabila almari sampai ke atas karpet, ia menjadi sangat berat untuk ditolak! Adakah jenis permukaan mempengaruhi daya yang diperlukan?",
 tujuan:"Mengkaji kesan jenis permukaan terhadap daya geseran.",
 situasi:"Almari lebih sukar ditolak di atas karpet berbanding di atas jubin.",
 masalah:["Bagaimanakah jenis permukaan mempengaruhi daya geseran?","Berapakah berat almari?","Mengapakah karpet berwarna merah?"],
 hipotesis:["Semakin kasar permukaan, semakin besar daya geseran.","Semakin licin permukaan, semakin besar daya geseran.","Daya geseran hanya wujud di atas karpet."],
 mv:{n:"Jenis permukaan",v:[{k:"kaca",l:"Kaca",f:1.0,c:"#bfe8ff",tx:0},{k:"kayu",l:"Papan kayu",f:2.0,c:"#c97a3a",tx:1},{k:"tuala",l:"Kain tuala",f:3.0,c:"#ff9ad0",tx:2},{k:"pasir",l:"Kertas pasir",f:4.5,c:"#d8b46a",tx:3}]},
 rv:{n:"Bacaan neraca spring",u:"N",dp:1,tol:0.3,step:0.5},malar:["Jisim blok kayu","Neraca spring yang sama","Cara menarik (perlahan dan mendatar)"],
 radas:["Blok kayu bercangkuk","Neraca spring","Kepingan kaca","Papan kayu","Kain tuala","Kertas pasir"],bukan:["Termometer","Bikar","Magnet"],
 prosedur:["Letakkan blok kayu di atas permukaan kaca.","Sangkutkan neraca spring pada cangkuk blok kayu.","Tarik neraca spring perlahan-lahan secara mendatar.","Rekod bacaan neraca spring ketika blok mula bergerak.","Ulang dengan papan kayu, kain tuala dan kertas pasir."],
 arahan:"Pilih permukaan, tekan MULA untuk menarik blok, kemudian baca neraca spring ketika blok mula bergerak.",
 hasil:v=>v.f,graf:"palang",alat:{k:"neracaSpring",max:6,live:(t,v)=>Math.min(v,v*t/.7)},masa:3000,
 lukis(el,v,t){const pull=Math.min(1,t/.7),mv=t>.7?(t-.7)/.3*90:0,bx=120+mv,sp=20+pull*30;
  const tex=[``,[0,1,2,3,4,5].map(i=>`<path d="M${30+i*60} 172h40" stroke="#8a5a2a" stroke-width="2"/>`).join(""),[...Array(30)].map((_,i)=>`<path d="M${22+i*12} 168v10" stroke="#e070b0" stroke-width="3"/>`).join(""),[...Array(60)].map((_,i)=>`<circle cx="${22+(i*37)%356}" cy="${166+(i*13)%14}" r="1.6" fill="#8a6a2a"/>`).join("")][v.tx];
  el.innerHTML=SV(`<rect width="400" height="240" fill="#141a3e"/><rect x="20" y="160" width="360" height="24" fill="${v.c}"/>${tex}${T(200,206,v.l,{s:13,c:"#ffc83d"})}
  <rect x="${bx}" y="120" width="70" height="40" rx="4" fill="#a8742e" stroke="#fff" stroke-width="2"/>${T(bx+35,145,"blok",{s:11})}
  <path d="M${bx+70} 140h10" stroke="#ccc" stroke-width="3"/><path d="M${bx+80} 140${[...Array(8)].map((_,i)=>`l${sp/16} ${i%2?6:-6}l${sp/16} ${i%2?-6:6}`).join("")}" stroke="#d8ecff" stroke-width="2" fill="none"/><rect x="${bx+80+sp}" y="128" width="40" height="24" rx="5" fill="#eef3ff"/>
  <circle cx="${bx+136+sp}" cy="140" r="9" fill="#ffc8a0"/>${t>.7?T(bx+35,108,"bergerak!",{s:12,c:"#7cf0c0"}):""}`)},
 tafsir:["Semakin kasar permukaan, semakin besar bacaan neraca spring.","Semua permukaan memberi bacaan yang sama.","Kaca memberi bacaan paling besar."],
 kesimpulan:["Permukaan yang lebih kasar menghasilkan daya geseran yang lebih besar.","Permukaan licin menghasilkan daya geseran paling besar.","Jenis permukaan tidak mempengaruhi daya geseran."],
 sebab:"Daya geseran ialah daya yang menentang pergerakan antara dua permukaan yang bersentuhan. Permukaan kasar mempunyai banyak bonjolan kecil yang tersangkut antara satu sama lain, jadi lebih banyak daya diperlukan untuk menggerakkan blok.",
 harian:"Tayar dan tapak kasut dibuat bercorak dan kasar supaya tidak tergelincir, manakala papan gelongsor dibuat licin supaya kita meluncur laju."};

/* Tingkatan 1 · Udara */
EKS.lilin={t:"Lilin dan Saiz Balang",tahap:"Tingkatan 1",c:"#ff9a3d",
 cerita:"Semasa kem pengakap, Saif menelangkupkan sebuah gelas di atas lilin dan nyalaan padam selepas beberapa saat. Kawannya menggunakan balang yang lebih besar dan lilinnya menyala lebih lama. Apakah kaitan isi padu udara dengan pembakaran?",
 tujuan:"Mengkaji hubungan antara isi padu udara dengan tempoh lilin menyala.",
 situasi:"Lilin dalam balang besar menyala lebih lama daripada lilin dalam balang kecil.",
 masalah:["Bagaimanakah isi padu udara mempengaruhi tempoh lilin menyala?","Apakah warna nyalaan lilin?","Mengapakah lilin diperbuat daripada lilin parafin?"],
 hipotesis:["Semakin besar isi padu udara, semakin lama lilin menyala.","Semakin besar isi padu udara, semakin cepat lilin padam.","Saiz balang tidak mempengaruhi lilin."],
 mv:{n:"Isi padu balang gas",v:[{k:"250",l:"250 ml",ml:250},{k:"500",l:"500 ml",ml:500},{k:"750",l:"750 ml",ml:750},{k:"1000",l:"1000 ml",ml:1000}]},
 rv:{n:"Tempoh lilin menyala",u:"s",dp:0,tol:1,step:1},malar:["Saiz dan jenis lilin","Cara menelangkupkan balang","Suhu bilik"],
 radas:["Lilin","Balang gas pelbagai saiz","Jam randik","Mancis","Plastisin"],bukan:["Neraca spring","Magnet","Kanta cembung"],
 prosedur:["Lekatkan lilin di atas meja dengan plastisin.","Nyalakan lilin dengan mancis.","Telangkupkan balang gas 250 ml di atas lilin dan mulakan jam randik serentak.","Hentikan jam randik apabila nyalaan padam dan rekod masa.","Ulang dengan balang 500 ml, 750 ml dan 1000 ml."],
 arahan:"Pilih balang, tekan MULA untuk menelangkupkannya di atas lilin, kemudian baca jam randik apabila nyalaan padam.",
 hasil:v=>Math.round(noise(v.ml*0.034,0.6)),graf:"garis",alat:{k:"jamRandik"},masa:3600,
 lukis(el,v,t){const jh=40+v.ml/1000*120,jw=50+v.ml/1000*60,down=Math.min(1,t/.12),fl=t<.12?1:Math.max(0,1-(t-.12)/.86),jy=190-jh;
  el.innerHTML=SV(`<rect width="400" height="240" fill="#141a3e"/><rect x="40" y="190" width="320" height="10" fill="#6a4a2a"/><ellipse cx="200" cy="188" rx="22" ry="5" fill="#9aa"/><rect x="192" y="160" width="16" height="28" fill="#f2f6ff"/><path d="M200 160v-6" stroke="#333" stroke-width="2"/>
  ${fl>0?`<path d="M200 ${154-26*fl}q${-9*fl} ${16*fl} 0 ${24*fl}q${9*fl} ${-8*fl} 0 ${-24*fl}z" fill="#ffb800" opacity="${.4+.6*fl}"/><path d="M200 ${154-14*fl}q-4 8 0 12q4-4 0-12z" fill="#fff4b0"/>`:`<path class="mk-smk" d="M200 150q-8-14 0-26t0-24" stroke="#bbb" stroke-width="3" fill="none" opacity=".6"/>`}
  <g transform="translate(0 ${-(1-down)*80})"><path d="M${200-jw/2} 190V${jy+12}q0-12 12-12h${jw-24}q12 0 12 12V190" fill="rgba(200,230,255,.15)" stroke="#d8ecff" stroke-width="3"/>${T(200,jy-8,v.l,{s:12,c:"#7cc4ff"})}</g>`)},
 tafsir:["Semakin besar isi padu balang, semakin lama lilin menyala.","Semakin besar isi padu balang, semakin singkat lilin menyala.","Tempoh lilin menyala sama untuk semua balang."],
 kesimpulan:["Pembakaran memerlukan oksigen; balang besar mengandungi lebih banyak oksigen, jadi lilin menyala lebih lama.","Lilin padam kerana balang menjadi terlalu sejuk.","Lilin padam kerana karbon dioksida menambah oksigen."],
 sebab:"Pembakaran memerlukan oksigen. Udara mengandungi kira-kira 21% oksigen. Balang yang lebih besar memerangkap lebih banyak udara, jadi lebih banyak oksigen tersedia untuk pembakaran. Apabila oksigen hampir habis, nyalaan padam.",
 harian:"Alat pemadam api jenis karbon dioksida dan selimut kebakaran berfungsi dengan memutuskan bekalan oksigen kepada api."};
})();
