/* Mini-game sekolah rendah (Tahun 2 dan 3). Tahap diambil dari window.SUBJ.lvl. */
(function(){
const G=window.GAMES=window.GAMES||{};
const LV=()=>(window.SUBJ&&window.SUBJ.lvl)||2;
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const fb=(ok,msg,btn)=>`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Hebat, betul!":"Belum tepat."}</b><div>${msg}</div><div class="r"><button class="btn" id="gnx">${btn||"SETERUSNYA"}</button></div></div>`;
const pad=n=>String(n).padStart(2,"0");
const rm=s=>{const r=Math.floor(s/100),c=s%100;return "RM"+r+"."+pad(c)};
function qseq(a,el,list,cb){let i=0,ok=0;const one=()=>{if(i>=list.length)return cb(ok);const [q,opts,ex]=list[i],o=a.shuf(opts);
 el.innerHTML=`<div class="task">${q}</div><div class="opts" style="margin-top:10px">${o.map((v,k)=>`<button class="ch" data-k="${k}">${v}</button>`).join("")}</div><div class="fbq"></div>`;
 el.querySelector(".opts").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const good=o[+b.dataset.k]===opts[0];if(good)ok++;a.award(good);
  el.querySelectorAll(".opts .ch").forEach(x=>{x.disabled=true;if(o[+x.dataset.k]===opts[0])x.classList.add("ok")});if(!good)b.classList.add("no");
  el.querySelector(".fbq").innerHTML=`<div class="fb ${good?"ok":"no"}"><b>${good?"Hebat, betul!":"Belum tepat."}</b><div>${ex||""}</div><div class="r"><button class="btn">TERUSKAN</button></div></div>`;
  el.querySelector(".fbq .btn").addEventListener("click",()=>{i++;one()})})};one()}

/* ===== Jam: baca dan set masa ===== */
G.jam={t:"Permainan: Jam Ajaib",d:"Baca jam dan gerakkan jarum jam",run(a){const R=8,st=LV()>=3?1:5;let i=0,ok=0;
 const mk=()=>({h:ri(1,12),m:st===5?ri(0,11)*5:ri(0,59)}),fmt=t=>t.h+":"+pad(t.m);
 const one=()=>{if(i>=R)return a.done(ok,R);a.prog(i/R*100);const t=mk();
  if(i%2===0){const set=new Set([fmt(t)]),o=[fmt(t)];while(o.length<3){const w=Math.random()<.5?{h:t.h,m:(t.m+(st===5?ri(1,11)*5:ri(1,59)))%60}:{h:t.m===0?t.h:(t.h%12)+1,m:t.m};if(st===5&&Math.random()<.35){w.h=(t.m/5)||12;w.m=(t.h%12)*5}const f=fmt(w);if(!set.has(f)){set.add(f);o.push(f)}}const sh=a.shuf(o);
   a.A(`<h2>Pukul berapakah sekarang? (${i+1}/${R})</h2><p class="lead">Jarum pendek merah tunjuk jam. Jarum panjang biru tunjuk minit.</p><div class="labfig" style="max-width:280px;margin:0 auto">${a.fig.jam([t.h,t.m])}</div><div class="opts" id="o" style="margin-top:12px">${sh.map(v=>`<button class="ch" data-v="${v}" style="font-size:26px;text-align:center">${v}</button>`).join("")}</div><div id="f"></div>`);
   a.$("o").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const g=b.dataset.v===fmt(t);if(g)ok++;a.award(g);a.$("o").querySelectorAll(".ch").forEach(x=>{x.disabled=true;if(x.dataset.v===fmt(t))x.classList.add("ok")});if(!g)b.classList.add("no");
    a.$("f").innerHTML=fb(g,`Jam menunjukkan <b>${fmt(t)}</b>. Jarum pendek dekat ${t.h}, jarum panjang pada ${t.m} minit.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})}
  else{const cur={h:12,m:0};
   const draw=()=>{a.$("ck").innerHTML=a.fig.jam([cur.h,cur.m]);a.$("dg").textContent=fmt(cur)};
   a.A(`<h2>Gerakkan jarum ke pukul <span style="color:var(--gold)">${fmt(t)}</span> (${i+1}/${R})</h2><div class="labfig" id="ck" style="max-width:280px;margin:0 auto"></div><p style="text-align:center;font-size:22px;margin:6px 0" class="t" id="dg"></p>
   <div class="ctl" style="justify-content:center;gap:8px;flex-wrap:wrap"><button class="btn sec" data-d="h-1">Jam −</button><button class="btn sec" data-d="h1">Jam +</button><button class="btn sec" data-d="m-${st===1?1:5}">Minit −${st===1?1:5}</button><button class="btn sec" data-d="m${st===1?1:5}">Minit +${st===1?1:5}</button>${st===1?'<button class="btn sec" data-d="m10">Minit +10</button>':""}<button class="btn" id="ok">SEMAK</button></div><div id="f"></div>`);draw();
   a.$("arena").querySelectorAll("[data-d]").forEach(b=>b.addEventListener("click",()=>{const d=b.dataset.d,v=+d.slice(1);if(d[0]==="h")cur.h=((cur.h-1+v+12)%12)+1;else cur.m=(cur.m+v+60)%60;draw();a.snd("ok")}));
   a.$("ok").addEventListener("click",()=>{if(a.$("ok").disabled)return;a.$("ok").disabled=true;const g=cur.h===t.h&&cur.m===t.m;if(g)ok++;a.award(g);a.$("arena").querySelectorAll("[data-d]").forEach(b=>b.disabled=true);
    a.$("f").innerHTML=fb(g,g?"Jarum jam kamu tepat!":`Jam kamu ${fmt(cur)}. Sepatutnya ${fmt(t)}: jarum panjang pada ${t.m} minit, jarum pendek dekat ${t.h}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})}};
 one()}};

/* ===== Wang: bayar jumlah yang tepat ===== */
G.wang={t:"Permainan: Kedai Runcit",d:"Pilih wang kertas dan syiling untuk bayar tepat",run(a){const t3=LV()>=3,R=6,D=t3?["RM100","RM50","RM20","RM10","RM5","RM1","50sen","20sen","10sen"]:["RM50","RM20","RM10","RM5","RM1","50sen","20sen","10sen"];
 const val=x=>x.endsWith("sen")?+x.replace("sen",""):+x.slice(2)*100,ITEM=["sebuah buku cerita","sebotol air","sebiji bola","sekotak pensel warna","sebuah beg sekolah","sepasang kasut","sebuah basikal mainan","sebuah jam tangan"];let i=0,ok=0;
 const one=()=>{if(i>=R)return a.done(ok,R);a.prog(i/R*100);const tg=t3?ri(12,350)*100+ri(0,9)*10:ri(2,95)*100+ri(0,9)*10,it=a.rnd(ITEM),tray=[];
  const draw=()=>{const s=tray.reduce((p,x)=>p+val(x),0);a.$("tr").innerHTML=tray.length?tray.map((x,k)=>`<button class="ch" data-k="${k}" title="Buang">${x.endsWith("sen")?x.replace("sen"," sen"):x} ✕</button>`).join(""):'<span class="small">Belum ada wang. Tekan wang di bawah.</span>';a.$("tot").textContent=t3?`${tray.length} keping`:`Jumlah: ${rm(s)}`};
  a.A(`<h2>Harga ${it}: <span style="color:var(--gold)">${rm(tg)}</span> (${i+1}/${R})</h2><p class="lead">Tekan wang untuk bayar harga yang tepat.${t3?" Kira sendiri jumlahnya!":""} Tekan wang di dalam bakul untuk buang.</p>
  <div class="pool" id="dn">${D.map(x=>`<button class="ch" data-x="${x}" style="min-width:90px;text-align:center;border-color:${x.endsWith("sen")?"#ffc83d":"#2ee59d"}">${x.endsWith("sen")?x.replace("sen"," sen"):x}</button>`).join("")}</div>
  <p class="small" style="margin:12px 0 6px">Bakul bayaran · <b id="tot"></b></p><div class="pool" id="tr"></div><div class="nav"><span></span><button class="btn" id="ok">BAYAR</button></div><div id="f"></div>`);draw();
  a.$("dn").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;tray.push(b.dataset.x);a.snd("ok");draw()});
  a.$("tr").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;tray.splice(+b.dataset.k,1);draw()});
  a.$("ok").addEventListener("click",()=>{if(!tray.length||a.$("ok").disabled)return;a.$("ok").disabled=true;a.$("arena").querySelectorAll("#dn .ch,#tr .ch").forEach(b=>b.disabled=true);const s=tray.reduce((p,x)=>p+val(x),0),g=s===tg;if(g)ok++;a.award(g);
   a.$("f").innerHTML=fb(g,g?`Tepat ${rm(tg)}. Peniaga tersenyum!`:`Kamu bayar ${rm(s)}, harga ialah ${rm(tg)}. ${s>tg?`Lebih ${rm(s-tg)}.`:`Kurang ${rm(tg-s)}.`}`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};
 one()}};

/* ===== Sifir: arked darab dan bahagi ===== */
G.sifir={t:"Arked Sifir",d:"Jawab darab dan bahagi sepantas kilat",run(a){const t3=LV()>=3,TB=t3?[2,3,4,5,6,7,8,9,10]:[2,3,4,5,10],TT=90;let t=TT,score=0,n=0,cur;
 a.A(`<h2>Arked Sifir</h2><p class="lead">Jawab sebanyak mungkin dalam ${TT} saat. Jawapan salah menolak 3 saat.</p><div class="timer"><i id="tbar"></i></div><div class="hud"><span class="pill" id="sc">Skor 0</span><span class="pill" id="tm">${TT} s</span></div><div class="arc" id="q" style="font-size:44px"></div><div class="opts" id="o" style="grid-template-columns:repeat(3,1fr)"></div>`);
 const nx=()=>{const x=a.rnd(TB),y=ri(1,10),div=Math.random()<.4;cur=div?{s:`${x*y} ÷ ${x}`,r:y}:{s:`${x} × ${y}`,r:x*y};const set=new Set([cur.r]);while(set.size<3){const w=cur.r+a.rnd([-x,x,-1,1,2,-2,10]);if(w>=0)set.add(w)}
  a.$("q").textContent=cur.s+" = ?";a.$("o").innerHTML=a.shuf([...set]).map(v=>`<button class="ch" data-v="${v}" style="font-size:30px;text-align:center">${v}</button>`).join("")};
 a.$("o").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||t<=0)return;const g=+b.dataset.v===cur.r;n++;a.snd(g);if(g){score++;a.$("sc").textContent="Skor "+score}else{t=Math.max(0,t-3);b.classList.add("no","shake")}setTimeout(()=>{if(a.$("q")&&t>0)nx()},g?100:400)});
 nx();a.G.tm=setInterval(()=>{t-=.1;const bar=a.$("tbar");if(!bar){clearInterval(a.G.tm);return}bar.style.width=Math.max(0,t/TT*100)+"%";a.$("tm").textContent=Math.ceil(Math.max(0,t))+" s";a.prog((1-t/TT)*100);
  if(t<=0){clearInterval(a.G.tm);a.G.xp+=score*3;a.G.n+=n;a.G.ok+=score;a.done(score,Math.max(n,1))}},100)}};

/* ===== Pecahan: lorek pizza ===== */
G.pecahan={t:"Permainan: Pizza Pecahan",d:"Lorek bahagian pizza ikut pecahan",run(a){const t3=LV()>=3,R=6;let i=0,ok=0;
 const one=()=>{if(i>=R)return a.done(ok,R);a.prog(i/R*100);let d=a.rnd(t3?[2,3,4,5,6,8,10]:[2,3,4,5,6,8]),n=ri(1,d-1),parts=d;if(t3&&i%3===2&&d<=5){parts=d*2}const need=n*parts/d,sel=new Set();
  const svg=()=>{const cx=110,cy=110,r=95;let b="";for(let k=0;k<parts;k++){const a1=k*2*Math.PI/parts-Math.PI/2,a2=(k+1)*2*Math.PI/parts-Math.PI/2;b+=`<path data-k="${k}" style="cursor:pointer" d="M${cx} ${cy}L${cx+r*Math.cos(a1)} ${cy+r*Math.sin(a1)}A${r} ${r} 0 0 1 ${cx+r*Math.cos(a2)} ${cy+r*Math.sin(a2)}z" fill="${sel.has(k)?"#ffc83d":"#c9783a"}" stroke="#fff" stroke-width="3"/>`}return `<svg viewBox="0 0 220 220" style="max-width:260px;display:block;margin:0 auto">${b}</svg>`};
  a.A(`<h2>Lorek <span style="color:var(--gold)">${n}/${d}</span> daripada pizza ini (${i+1}/${R})</h2><p class="lead">Pizza dipotong kepada ${parts} bahagian sama besar. Tekan potongan untuk lorek.${parts!==d?" Petua: cari pecahan setara!":""}</p><div id="pz"></div><p style="text-align:center" class="t" id="ct"></p><div class="nav"><span></span><button class="btn" id="ok">SEMAK</button></div><div id="f"></div>`);
  const draw=()=>{a.$("pz").innerHTML=svg();a.$("ct").textContent=`Dilorek: ${sel.size}/${parts}`};draw();
  a.$("pz").addEventListener("click",e=>{if(a.$("ok").disabled)return;const p=e.target.closest("path");if(!p)return;const k=+p.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);a.snd("ok");draw()});
  a.$("ok").addEventListener("click",()=>{if(a.$("ok").disabled)return;a.$("ok").disabled=true;const g=sel.size===need;if(g)ok++;a.award(g);a.$("f").innerHTML=fb(g,`${n}/${d} bermaksud ${n} bahagian daripada ${d} bahagian sama besar.${parts!==d?` Pizza ini ada ${parts} bahagian, jadi lorek ${need} bahagian (${n}/${d} = ${need}/${parts}).`:""}`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};
 one()}};

/* ===== Nilai tempat: bina nombor dengan blok ===== */
G.nilaiTempat={t:"Permainan: Bina Nombor",d:"Tambah blok ribu, ratus, puluh dan sa",run(a){const t3=LV()>=3,R=6,P=t3?["ribu","ratus","puluh","sa"]:["ratus","puluh","sa"];let i=0,ok=0;
 const one=()=>{if(i>=R)return a.done(ok,R);a.prog(i/R*100);const tg=t3?ri(1000,9999):ri(100,999),dg=String(tg).split("").map(Number),c=P.map(()=>0);
  const draw=()=>{const v=t3?c:[0,...c];a.$("bk").innerHTML=a.fig.blok(v);a.$("nm").textContent=c.join("")};
  a.A(`<h2>Bina nombor <span style="color:var(--gold)">${tg.toLocaleString("ms-MY")}</span> (${i+1}/${R})</h2><p class="lead">Tekan + dan − untuk setiap nilai tempat.</p><div class="labfig" id="bk"></div><p class="t" style="text-align:center;font-size:30px;margin:6px 0" id="nm"></p>
  <div class="ctl" style="justify-content:center;gap:10px;flex-wrap:wrap">${P.map((p,k)=>`<div style="text-align:center"><div class="small">${p}</div><button class="btn sec" data-k="${k}" data-d="-1" style="padding:8px 14px">−</button> <button class="btn sec" data-k="${k}" data-d="1" style="padding:8px 14px">+</button></div>`).join("")}<button class="btn" id="ok">SEMAK</button></div><div id="f"></div>`);draw();
  a.$("arena").querySelectorAll("[data-d]").forEach(b=>b.addEventListener("click",()=>{const k=+b.dataset.k;c[k]=Math.max(0,Math.min(9,c[k]+ +b.dataset.d));a.snd("ok");draw()}));
  a.$("ok").addEventListener("click",()=>{if(a.$("ok").disabled)return;a.$("ok").disabled=true;a.$("arena").querySelectorAll("[data-d]").forEach(b=>b.disabled=true);const g=c.every((v,k)=>v===dg[k]);if(g)ok++;a.award(g);
   a.$("f").innerHTML=fb(g,`${tg.toLocaleString("ms-MY")} = ${P.map((p,k)=>`${dg[k]} ${p}`).join(" + ")}.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};
 one()}};

/* ===== Koordinat: cari harta karun ===== */
G.koordinat={t:"Permainan: Harta Karun Koordinat",d:"Tekan titik koordinat yang betul",run(a){const R=6;let i=0,ok=0;
 const one=()=>{if(i>=R)return a.done(ok,R);a.prog(i/R*100);const x=ri(0,6),y=ri(0,6),g=34,ox=40,oy=250;let b="";
  for(let p=0;p<=6;p++)b+=`<line x1="${ox+p*g}" y1="${oy}" x2="${ox+p*g}" y2="${oy-6*g}" stroke="rgba(255,255,255,.25)"/><line x1="${ox}" y1="${oy-p*g}" x2="${ox+6*g}" y2="${oy-p*g}" stroke="rgba(255,255,255,.25)"/><text x="${ox+p*g}" y="${oy+20}" fill="#a9b8e6" font-size="14" text-anchor="middle" font-weight="800">${p}</text>${p?`<text x="${ox-12}" y="${oy-p*g+5}" fill="#a9b8e6" font-size="14" text-anchor="end" font-weight="800">${p}</text>`:""}`;
  for(let p=0;p<=6;p++)for(let q=0;q<=6;q++)b+=`<circle data-x="${p}" data-y="${q}" cx="${ox+p*g}" cy="${oy-q*g}" r="12" fill="rgba(255,255,255,.01)" style="cursor:pointer"/>`;
  a.A(`<h2>Tanam harta karun di <span style="color:var(--gold)">(${x}, ${y})</span> (${i+1}/${R})</h2><p class="lead">Nombor pertama: gerak ke kanan (paksi-x). Nombor kedua: gerak ke atas (paksi-y).</p><svg id="gd" viewBox="0 0 300 280" style="max-width:380px;display:block;margin:0 auto"><path d="M${ox} ${oy}H${ox+6*g+14}M${ox} ${oy}V${oy-6*g-14}" stroke="#fff" stroke-width="3"/><text x="${ox+6*g+22}" y="${oy+5}" fill="#fff" font-size="15">x</text><text x="${ox-4}" y="${oy-6*g-20}" fill="#fff" font-size="15">y</text>${b}</svg><div id="f"></div>`);
  let done=false;a.$("gd").addEventListener("click",e=>{const c=e.target.closest("circle");if(!c||done)return;done=true;const px=+c.dataset.x,py=+c.dataset.y,good=px===x&&py===y;if(good)ok++;a.award(good);
   a.$("gd").insertAdjacentHTML("beforeend",`<circle cx="${ox+px*g}" cy="${oy-py*g}" r="9" fill="${good?"#2ee59d":"#ff4f6d"}" stroke="#fff" stroke-width="2"/>${good?"":`<circle cx="${ox+x*g}" cy="${oy-y*g}" r="9" fill="#ffc83d" stroke="#fff" stroke-width="2"/>`}`);
   a.$("f").innerHTML=fb(good,good?`Harta karun di (${x}, ${y})!`:`Kamu tekan (${px}, ${py}). Titik (${x}, ${y}) ditanda kuning: ${x} ke kanan, kemudian ${y} ke atas.`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};
 one()}};

/* ===== Isih ke dalam bakul (dikongsi) ===== */
function sorter(t,d,q,bins,items){return {t,d,run(a){const L=a.shuf(items).slice(0,8);let i=0,ok=0;
 const one=()=>{if(i>=L.length)return a.done(ok,L.length);a.prog(i/L.length*100);const [nm,k,why]=L[i];
  a.A(`<h2>${q} (${i+1}/${L.length})</h2><div class="arc" style="font-size:32px;margin:14px 0">${a.tx(nm)}</div><div class="opts" id="o" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">${bins.map((b,j)=>`<button class="ch" data-j="${j}" style="text-align:center">${b}</button>`).join("")}</div><div id="f"></div>`);
  a.$("o").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const g=+b.dataset.j===k;if(g)ok++;a.award(g);a.$("o").querySelectorAll(".ch").forEach(x=>{x.disabled=true;if(+x.dataset.j===k)x.classList.add("ok")});if(!g)b.classList.add("no");
   a.$("f").innerHTML=fb(g,`<b>${nm}</b>: ${bins[k]}. ${why||""}`);a.$("gnx").addEventListener("click",()=>{i++;one()})})};one()}}}
G.sBiak=sorter("Isih: Bertelur atau Beranak?","Kenal pasti cara haiwan membiak","Haiwan ini membiak dengan cara…",["Bertelur","Beranak"],[["Ayam",0,"Ayam bertelur, kemudian telur dieram."],["Kucing",1,""],["Penyu",0,"Penyu bertelur di dalam pasir pantai."],["Lembu",1,""],["Ikan emas",0,""],["Arnab",1,""],["Katak",0,"Telur katak menetas menjadi berudu."],["Ikan paus",1,"Ikan paus ialah mamalia, jadi ia beranak."],["Buaya",0,""],["Kambing",1,""],["Itik",0,""],["Kelawar",1,"Kelawar ialah mamalia yang boleh terbang."],["Rama-rama",0,""],["Gajah",1,""]]);
G.sTabiat=sorter("Isih: Apa Haiwan Ini Makan?","Herbivor, karnivor atau omnivor","Haiwan ini ialah…",["Herbivor (tumbuhan)","Karnivor (daging)","Omnivor (kedua-duanya)"],[["Lembu",0,"Lembu makan rumput."],["Harimau",1,""],["Ayam",2,"Ayam makan bijirin dan cacing."],["Arnab",0,""],["Helang",1,""],["Beruang",2,"Beruang makan buah, madu dan ikan."],["Kambing",0,""],["Buaya",1,""],["Monyet",2,"Monyet makan buah dan serangga."],["Rusa",0,""],["Singa",1,""],["Itik",2,""],["Gajah",0,""],["Ular",1,""]]);
G.sMakanan=sorter("Isih: Kelas Makanan","Masukkan makanan ke kelas yang betul","Makanan ini kaya dengan…",["Karbohidrat","Protein","Lemak","Vitamin dan garam mineral"],[["Nasi",0,"Karbohidrat memberi tenaga."],["Roti",0,""],["Telur",1,"Protein untuk tumbesaran."],["Ikan",1,""],["Mentega",2,"Lemak memberi tenaga dan haba badan."],["Minyak masak",2,""],["Oren",3,"Vitamin melindungi badan daripada penyakit."],["Bayam",3,""],["Ayam",1,""],["Mi",0,""],["Kentang",0,""],["Susu",1,""],["Lobak merah",3,""],["Keju",2,""]]);
G.sAsid=sorter("Isih: Asid, Alkali atau Neutral?","Uji bahan dengan kertas litmus","Bahan ini ialah…",["Asid","Alkali","Neutral"],[["Jus limau",0,"Asid rasa masam dan menukar litmus biru kepada merah."],["Cuka",0,""],["Air sabun",1,"Alkali rasa pahit, licin dan menukar litmus merah kepada biru."],["Ubat gigi",1,""],["Air suling",2,"Neutral tidak mengubah warna kedua-dua kertas litmus."],["Air garam",2,""],["Jus tomato",0,""],["Serbuk penaik",1,""],["Air gula",2,""],["Jus belimbing",0,""],["Syampu",1,""],["Air kapur",1,""]]);
G.sCahaya=sorter("Isih: Bagaimana Cahaya Melaluinya?","Legap, lut cahaya atau lut sinar","Objek ini ialah…",["Lut sinar (semua cahaya lalu)","Lut cahaya (sedikit cahaya lalu)","Legap (tiada cahaya lalu)"],[["Kaca jernih",0,"Kita boleh nampak dengan jelas melaluinya."],["Plastik jernih",0,""],["Kertas minyak",1,"Kita nampak kabur melaluinya."],["Kaca kabur",1,""],["Kayu",2,"Objek legap membentuk bayang-bayang yang gelap."],["Buku",2,""],["Air jernih",0,""],["Kertas surih",1,""],["Batu",2,""],["Kadbod",2,""],["Plastik lutsinar berwarna",0,""],["Kain nipis",1,""]]);
G.sAsing=sorter("Isih: Cara Mengasingkan Campuran","Pilih kaedah terbaik untuk mengasingkan campuran","Kaedah terbaik ialah…",["Menapis","Mengayak","Menggunakan magnet","Mengutip dengan tangan"],[["Pasir dan air",0,"Kertas turas menahan pasir, air turun ke bawah."],["Kapur dan air",0,""],["Beras dan tepung",1,"Tepung yang halus jatuh melalui lubang ayak."],["Kacang hijau dan tepung",1,""],["Klip kertas dan pasir",2,"Magnet menarik klip kertas besi."],["Paku dan serbuk kayu",2,""],["Guli dan bola pingpong",3,"Objek besar boleh dikutip satu per satu."],["Batu kecil dan daun kering",3,""],["Pin dan beras",2,""],["Teh daun dan air",0,""]]);
G.sBiakTumbuhan=sorter("Isih: Cara Tumbuhan Membiak","Biji benih, keratan batang, daun, spora atau ubi","Tumbuhan ini membiak melalui…",["Biji benih","Keratan batang","Daun","Spora","Ubi / batang bawah tanah"],[["Rambutan",0,""],["Jagung",0,""],["Bunga raya",1,"Batang yang dipotong ditanam semula."],["Ubi kayu",1,"Petani menanam keratan batang ubi kayu."],["Cocor itik",2,"Anak pokok tumbuh di tepi daun."],["Begonia",2,""],["Cendawan",3,"Cendawan tidak berbiji, ia menghasilkan spora."],["Paku pakis",3,""],["Kentang",4,""],["Halia",4,""],["Kacang hijau",0,""],["Keladi",4,""]]);
G.sPrisma=sorter("Isih: Prisma atau Bukan Prisma?","Kenal pasti bentuk 3D","Bentuk ini ialah…",["Prisma","Bukan prisma"],[["Kubus",0,"Prisma ada dua permukaan hujung yang sama dan rata."],["Kuboid",0,""],["Prisma segi tiga",0,""],["Silinder",1,"Silinder ada permukaan melengkung."],["Kon",1,""],["Sfera",1,""],["Piramid",1,"Piramid ada satu bucu di atas, bukan dua hujung yang sama."],["Kotak kasut",0,""],["Bola",1,""],["Tin susu",1,""]]);

/* ===== Litar: adakah mentol menyala? ===== */
G.litar={t:"Makmal: Litar Elektrik",d:"Ramal sama ada mentol menyala",run(a){const V=[["lengkap",true,"Litar lengkap: arus mengalir dari sel kering melalui wayar ke mentol dan kembali."],["suisBuka",false,"Suis terbuka memutuskan litar. Tutup suis untuk menyalakan mentol."],["putus",false,"Wayar terputus. Arus tidak dapat mengalir dalam litar yang tidak lengkap."],["tiadaBateri",false,"Tiada sel kering, jadi tiada sumber elektrik."]],L=a.shuf(V.concat(a.shuf(V).slice(0,2)));let i=0,ok=0;
 const one=()=>{if(i>=L.length)return a.done(ok,L.length);a.prog(i/L.length*100);const [k,on,why]=L[i],pic=k==="lengkap"?"suisBuka":k;
  a.A(`<h2>Adakah mentol akan menyala? (${i+1}/${L.length})</h2><p class="lead">${k==="lengkap"?"Suis akan ditutup.":"Lihat litar dengan teliti."}</p><div class="labfig" id="lf" style="max-width:420px;margin:0 auto">${a.fig.litar([pic])}</div><div class="opts" id="o" style="grid-template-columns:1fr 1fr"><button class="ch" data-v="1" style="text-align:center">Menyala</button><button class="ch" data-v="0" style="text-align:center">Tidak menyala</button></div><div id="f"></div>`);
  a.$("o").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const g=(b.dataset.v==="1")===on;if(g)ok++;a.award(g);a.$("o").querySelectorAll(".ch").forEach(x=>{x.disabled=true;if((x.dataset.v==="1")===on)x.classList.add("ok")});if(!g)b.classList.add("no");
   setTimeout(()=>{if(a.$("lf"))a.$("lf").innerHTML=a.fig.litar([k])},300);a.$("f").innerHTML=fb(g,why);a.$("gnx").addEventListener("click",()=>{i++;one()})})};
 one()}};

/* ===== Bayang-bayang ===== */
G.bayang={t:"Makmal: Bayang-bayang",d:"Gerakkan lampu, perhatikan saiz bayang-bayang",run(a){let pos="jauh",seen=new Set();
 a.A(`<h2>Makmal Bayang-bayang</h2><div class="lab"><div class="task">Gerakkan lampu dekat dan jauh daripada objek. Perhatikan saiz bayang-bayang pada skrin.</div><div class="labfig" id="pic">${a.fig.bayang([pos])}</div>
 <div class="ctl" style="justify-content:center;gap:10px"><button class="btn sec" id="dk">LAMPU DEKAT</button><button class="btn sec" id="jh">LAMPU JAUH</button></div><div id="qz" style="margin-top:12px"></div></div>`);
 const go=p=>{pos=p;seen.add(p);a.$("pic").innerHTML=a.fig.bayang([p]);a.snd("ok");a.prog(seen.size*25);
  if(seen.size===2&&!a.$("qz").innerHTML)qseq(a,a.$("qz"),[["Apabila lampu didekatkan kepada objek, bayang-bayang menjadi…",["Lebih besar","Lebih kecil","Hilang"],"Lampu dekat, bayang-bayang besar."],["Bayang-bayang terbentuk kerana…",["Objek legap menghalang cahaya","Objek memantulkan cahaya","Skrin mengeluarkan cahaya"],"Cahaya bergerak lurus. Objek legap menghalang laluan cahaya."],["Objek manakah membentuk bayang-bayang paling gelap?",["Papan kayu","Kaca jernih","Kertas minyak"],"Kayu ialah objek legap."]],ok=>a.done(ok,3))};
 a.$("dk").addEventListener("click",()=>go("dekat"));a.$("jh").addEventListener("click",()=>go("jauh"))}};

/* ===== Terapung atau tenggelam (sekolah rendah) ===== */
G.apungKid={t:"Makmal: Terapung atau Tenggelam",d:"Ramal, kemudian jatuhkan objek ke dalam air",run(a){const O=a.shuf([["Gabus",1],["Bola pingpong",1],["Daun kering",1],["Kayu",1],["Paku besi",0],["Guli kaca",0],["Batu",0],["Syiling",0],["Getah pemadam",0],["Ais",1],["Minyak masak",1],["Madu",0]]).slice(0,8);let i=0,ok=0;
 const pic=(y,c)=>`<svg viewBox="0 0 320 200"><rect x="60" y="70" width="200" height="115" fill="#3d8bff" opacity=".45"/><path d="M60 30v155h200V30" fill="none" stroke="#fff" stroke-width="4"/><rect x="140" y="${y}" width="40" height="26" rx="8" fill="${c}" stroke="#fff" stroke-width="2"/></svg>`;
 const one=()=>{if(i>=O.length)return a.done(ok,O.length);a.prog(i/O.length*100);const [n,fl]=O[i],c=fl?"#ffc83d":"#ff4f6d";
  a.A(`<h2>${n}: terapung atau tenggelam? (${i+1}/${O.length})</h2><div class="labfig" id="pic" style="max-width:380px;margin:0 auto">${pic(10,"#a9b8e6")}</div><div class="opts" id="o" style="grid-template-columns:1fr 1fr"><button class="ch" data-v="1" style="text-align:center">Terapung</button><button class="ch" data-v="0" style="text-align:center">Tenggelam</button></div><div id="f"></div>`);
  a.$("o").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;const g=(+b.dataset.v)===fl;if(g)ok++;a.award(g);a.$("o").querySelectorAll(".ch").forEach(x=>{x.disabled=true;if(+x.dataset.v===fl)x.classList.add("ok")});if(!g)b.classList.add("no");
   let y=10;const tg=fl?58:156,iv=setInterval(()=>{y+=6;if(y>=tg){y=tg;clearInterval(iv)}if(a.$("pic"))a.$("pic").innerHTML=pic(y,c);else clearInterval(iv)},40);
   a.$("f").innerHTML=fb(g,`${n} ${fl?"kurang tumpat daripada air, jadi ia terapung":"lebih tumpat daripada air, jadi ia tenggelam"}.`);a.$("gnx").addEventListener("click",()=>{clearInterval(iv);i++;one()})})};one()}};
})();
