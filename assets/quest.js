{
const EMB={
nisbah:`<line x1="15" y1="110" x2="185" y2="110" stroke="#fff" stroke-width="6"/>${[-3,-2,-1,0,1,2,3].map((n,i)=>`<line x1="${25+i*25}" y1="98" x2="${25+i*25}" y2="122" stroke="#fff" stroke-width="4"/><text x="${25+i*25}" y="150" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="20" fill="${n<0?"#ff8fa3":n>0?"#7cc4ff":"#fff"}">${n}</text>`).join("")}<circle cx="50" cy="80" r="12" fill="#ff4f6d"/><circle cx="150" cy="80" r="12" fill="#3d8bff"/>`,
faktor:`<g font-family="Chakra Petch" font-weight="700" font-size="26" fill="#fff" text-anchor="middle"><text x="100" y="45">60</text><text x="55" y="105">2</text><text x="145" y="105">30</text><text x="100" y="165">2</text><text x="175" y="165">15</text></g><g stroke="#7cc4ff" stroke-width="5"><path d="M90 55L62 85M110 55L138 85M135 115L108 145M155 115L170 145"/></g><circle cx="55" cy="96" r="20" fill="none" stroke="#ffc83d" stroke-width="4"/><circle cx="100" cy="156" r="20" fill="none" stroke="#ffc83d" stroke-width="4"/>`,
kuasa:`<rect x="35" y="45" width="110" height="110" fill="rgba(124,196,255,.25)" stroke="#fff" stroke-width="5"/><path d="M35 82h110M35 118h110M72 45v110M108 45v110" stroke="#7cc4ff" stroke-width="2"/><text x="160" y="60" font-family="Chakra Petch" font-weight="700" font-size="34" fill="#ffc83d">x²</text><text x="90" y="190" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="24" fill="#fff">√9 = 3</text>`,
nisbah2:`<circle cx="100" cy="100" r="70" fill="#3d8bff" stroke="#fff" stroke-width="5"/><path d="M100 100L100 30A70 70 0 0 1 166.6 121.6z" fill="#ffc83d" stroke="#fff" stroke-width="4"/><text x="100" y="190" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="28" fill="#fff">2 : 3</text>`,
algebra:`<g font-family="Chakra Petch" font-weight="700" text-anchor="middle"><text x="100" y="95" font-size="54" fill="#fff">3x+2y</text><text x="60" y="160" font-size="40" fill="#ffc83d">a</text><text x="140" y="160" font-size="40" fill="#7cc4ff">b²</text></g>`,
neraca:`<path d="M100 40v120M60 170h80" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M30 70h140" stroke="#ffc83d" stroke-width="7" stroke-linecap="round"/><path d="M30 70l-18 45h36zM170 70l-18 45h36z" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="4"/><g font-family="Chakra Petch" font-weight="700" font-size="22" fill="#fff" text-anchor="middle"><text x="30" y="108">2x</text><text x="170" y="108">8</text></g>`,
taksama:`<g font-family="Chakra Petch" font-weight="700" text-anchor="middle"><text x="100" y="115" font-size="80" fill="#ffc83d">≤</text></g><line x1="20" y1="160" x2="180" y2="160" stroke="#fff" stroke-width="5"/><circle cx="70" cy="160" r="10" fill="#fff"/><path d="M70 160H175" stroke="#3d8bff" stroke-width="9"/><path d="M175 150l12 10-12 10z" fill="#3d8bff"/>`,
sudut:`<path d="M30 160H180M30 160L150 45" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M90 160A60 60 0 0 0 73 118" fill="none" stroke="#ffc83d" stroke-width="5"/><text x="110" y="140" font-family="Chakra Petch" font-weight="700" font-size="28" fill="#ffc83d">45°</text>`,
poligon:`<path d="M100 25L166 63V137L100 175L34 137V63z" fill="rgba(124,196,255,.25)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M100 25L100 175M34 63L166 137M166 63L34 137" stroke="#7cc4ff" stroke-width="2" stroke-dasharray="5 5"/>`,
luas:`<path d="M30 40h140v70H100v60H30z" fill="rgba(255,200,61,.3)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><g font-family="Chakra Petch" font-weight="700" font-size="20" fill="#fff" text-anchor="middle"><text x="100" y="32">10 cm</text><text x="65" y="115">A = ?</text></g>`,
venn:`<rect x="15" y="30" width="170" height="140" rx="10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="80" cy="100" r="45" fill="rgba(61,139,255,.45)" stroke="#fff" stroke-width="4"/><circle cx="125" cy="100" r="45" fill="rgba(255,200,61,.35)" stroke="#fff" stroke-width="4"/><text x="28" y="58" font-family="Chakra Petch" font-weight="700" font-size="22" fill="#fff">ξ</text>`,
data:`<path d="M30 170V30M30 170H185" stroke="#fff" stroke-width="5"/>${[[50,90],[85,50],[120,110],[155,70]].map(([x,h],i)=>`<rect x="${x}" y="${170-h}" width="26" height="${h}" fill="${["#3d8bff","#ffc83d","#2ee59d","#ff4f6d"][i]}"/>`).join("")}`,
pythagoras:`<path d="M40 160H140V60z" fill="rgba(124,196,255,.25)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M125 160v-15h15" fill="none" stroke="#fff" stroke-width="3"/><g font-family="Chakra Petch" font-weight="700" font-size="24" fill="#fff" text-anchor="middle"><text x="90" y="188">a</text><text x="160" y="115">b</text><text x="78" y="100" fill="#ffc83d">c</text></g><text x="100" y="40" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="22" fill="#ffc83d">a²+b²=c²</text>`,
flask:`<path d="M80 30h40v48l42 78a14 14 0 0 1-12 20H50a14 14 0 0 1-12-20l42-78z" fill="rgba(255,255,255,.1)" stroke="#fff" stroke-width="5"/><path d="M58 120h84l20 38a10 10 0 0 1-9 14H47a10 10 0 0 1-9-14z" fill="#3d8bff"/><circle cx="85" cy="140" r="7" fill="#fff" opacity=".7"/><circle cx="112" cy="152" r="5" fill="#fff" opacity=".6"/><rect x="74" y="22" width="52" height="12" rx="6" fill="#fff"/>`,
cell:`<ellipse cx="100" cy="100" rx="78" ry="64" fill="rgba(46,229,157,.25)" stroke="#2ee59d" stroke-width="7"/><circle cx="92" cy="96" r="24" fill="#7b3cff" stroke="#fff" stroke-width="5"/><circle cx="88" cy="92" r="7" fill="#fff" opacity=".6"/><ellipse cx="140" cy="120" rx="14" ry="8" fill="#ff9a3d"/><ellipse cx="58" cy="124" rx="12" ry="7" fill="#ff9a3d"/><circle cx="140" cy="78" r="6" fill="#2ee59d"/>`,
thermo:`<rect x="84" y="20" width="32" height="120" rx="16" fill="rgba(255,255,255,.15)" stroke="#fff" stroke-width="6"/><circle cx="100" cy="150" r="30" fill="#ff4f6d" stroke="#fff" stroke-width="6"/><rect x="93" y="60" width="14" height="90" fill="#ff4f6d"/><g stroke="#7cc4ff" stroke-width="6" stroke-linecap="round"><path d="M140 50h22M140 74h16M140 98h22"/></g><path d="M40 70c0-10 14-10 14 0 0-10 14-10 14 0 0 12-14 20-14 22 0-2-14-10-14-22z" fill="#ffc83d"/>`,
flower:`<g fill="#ff6fb5" stroke="#fff" stroke-width="4">${[0,72,144,216,288].map(a=>`<ellipse cx="100" cy="62" rx="22" ry="34" transform="rotate(${a} 100 96)"/>`).join("")}</g><circle cx="100" cy="96" r="20" fill="#ffc83d" stroke="#fff" stroke-width="4"/><path d="M100 130v56" stroke="#2ee59d" stroke-width="8"/><path d="M100 166c-20-4-30-16-34-26 14 0 30 8 34 26z" fill="#2ee59d"/>`,
atoms:`<rect x="20" y="20" width="160" height="160" rx="18" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="5"/>${[[50,140],[80,140],[110,140],[140,140],[65,112],[95,112],[125,112],[150,60],[60,60],[105,48]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="13" fill="${i<7?"#7cc4ff":"#ffc83d"}" stroke="#fff" stroke-width="3"/>`).join("")}`,
table:`${[[20,30,"H"],[20,80,"Li"],[20,130,"Na"],[150,30,"He"],[150,80,"Ne"],[150,130,"Ar"],[70,130,"Fe"],[110,80,"O"]].map(([x,y,s],i)=>`<rect x="${x}" y="${y}" width="${i===6||i===7?38:32}" height="40" rx="6" fill="${i<3?"#ff4f6d":i<6?"#7b3cff":"#3d8bff"}" stroke="#fff" stroke-width="3"/><text x="${x+(i>5?19:16)}" y="${y+27}" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="18" fill="#fff">${s}</text>`).join("")}`,
cloud:`<path d="M52 140a32 32 0 0 1 4-63 42 42 0 0 1 80-8 34 34 0 0 1 14 71z" fill="rgba(255,255,255,.9)"/><text x="100" y="120" text-anchor="middle" font-family="Chakra Petch" font-weight="700" font-size="34" fill="#0b2a7a">O₂</text><g stroke="#7cc4ff" stroke-width="7" stroke-linecap="round" fill="none"><path d="M30 168h90M60 186h100"/></g>`,
prism:`<path d="M100 30l64 120H36z" fill="rgba(255,255,255,.15)" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M10 96l78 6" stroke="#fff" stroke-width="7"/>${["#ff4f6d","#ff9a3d","#ffc83d","#2ee59d","#3d8bff","#5b4bff","#a64dff"].map((c,i)=>`<path d="M118 104L196 ${80+i*9}" stroke="${c}" stroke-width="6"/>`).join("")}`,
earth:`<circle cx="100" cy="100" r="78" fill="#7a4a2a" stroke="#fff" stroke-width="5"/><circle cx="100" cy="100" r="62" fill="#ff7a2f"/><circle cx="100" cy="100" r="40" fill="#ffb83d"/><circle cx="100" cy="100" r="20" fill="#fff4b0"/><path d="M100 22a78 78 0 0 1 78 78h-78z" fill="#030a24" opacity=".55"/>`};
const CUP=c=>`<path d="M30 18h40v22a20 20 0 0 1-40 0z" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M30 24H18a12 12 0 0 0 12 16M70 24h12a12 12 0 0 1-12 16" stroke="${c}" stroke-width="5" fill="none"/><path d="M44 60h12v12H44z" fill="${c}"/><rect x="32" y="72" width="36" height="10" rx="3" fill="${c}" stroke="#fff" stroke-width="2"/>`;
const TC={gold:["#ffc83d","Emas"],silver:["#d8e2f5","Perak"],bronze:["#d98a4b","Gangsa"]};

/* ===== ENJIN ===== */
const C=window.B;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let actx;
const snd=ok=>{try{actx=actx||new AudioContext();const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime;o.type=ok?"triangle":"sawtooth";o.frequency.setValueAtTime(ok?520:160,t);if(ok)o.frequency.exponentialRampToValueAtTime(1040,t+.12);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g).connect(actx.destination);o.start();o.stop(t+.31)}catch(e){}};
const DB={get(){let v=null;try{v=JSON.parse(localStorage.getItem((window.SUBJ||{}).key||"sainsT1Quest")||"null")}catch(e){}v=v&&v.best?v:{xp:0,best:{},read:{}};v.wrong=v.wrong||{};v.read=v.read||{};return v},set(v){try{localStorage.setItem((window.SUBJ||{}).key||"sainsT1Quest",JSON.stringify(v))}catch(e){}}};
let save=DB.get();

/* Istilah BI: tandakan istilah BM dengan padanan BI */
const GL=(()=>{const m=new Map();C.forEach(c=>(c.gl||[]).forEach(([bm,bi])=>{if(bm.toLowerCase()!==bi.toLowerCase()&&!m.has(bm.toLowerCase()))m.set(bm.toLowerCase(),[bm,bi])}));return [...m.values()].sort((a,b)=>b[0].length-a[0].length).map(([bm,bi])=>[new RegExp("(^|[^\\p{L}])("+bm.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","giu"),bi])})();
function tx(s){let h=esc(s);if(!save.bi)return h;const tok=[];
 GL.forEach(([re,bi])=>{h=h.replace(re,(m,pre,w)=>{tok.push(`${w} <i class="bi">(${esc(bi)})</i>`);return pre+"\u0001"+(tok.length-1)+"\u0002"})});
 return h.replace(/\u0001(\d+)\u0002/g,(m,i)=>tok[+i])}
function setBI(v){save.bi=v;DB.set(save);$("biT").setAttribute("aria-pressed",v);$("biT").textContent="Istilah BI: "+(v?"Hidup":"Mati")}
$("biT").addEventListener("click",()=>{setBI(!save.bi);if(!$("home").hidden)drawHome()});
setBI(!!save.bi);

const MS=[["notes","Kad Ilmu","Nota ringkas dan rajah","i"],["match","Padankan","Padankan istilah dengan maksud","⇄"],["order","Susun","Susun ikut urutan, 3 nyawa","↕"],["quiz","Kuiz","10 soalan rawak daripada 30","?"],["boss","Cabaran Bos","8 soalan KBAT bermasa","★"],["ulang","Ulang Soalan Salah","Soalan yang pernah kamu salah","↺"]];
const missionsOf=ch=>MS.filter(m=>(m[0]!=="order"||C[ch].order)&&(m[0]!=="ulang"||(save.wrong[ch]||[]).length));
let sel=0,G=null;
const trophyOf=p=>p>=90?"gold":p>=70?"silver":"bronze";
function chProg(ch){const ms=MS.filter(m=>["match","order","quiz","boss"].includes(m[0])&&(m[0]!=="order"||C[ch].order));return ms.filter(m=>save.best[ch+"-"+m[0]]).length/ms.length}
function drawHome(){
 const lv=Math.floor(save.xp/150)+1,pct=Math.round(save.xp%150/150*100);
 $("lvNum").textContent=lv;$("lvRing").style.setProperty("--p",pct+"%");$("xpTxt").textContent=save.xp+" XP";$("lvTxt").textContent=`Tahap ${lv} · ${150-save.xp%150} XP lagi`;
 const c=C[sel];$("hSub").textContent=`BAB ${sel+1}`;$("hTitle").textContent=c.n;$("hEmb").innerHTML=EMB[c.e];
 $("hMs").innerHTML=missionsOf(sel).map(m=>{const b=save.best[sel+"-"+m[0]],r=m[0]==="notes"&&save.read[sel],w=m[0]==="ulang"?(save.wrong[sel]||[]).length:0;
  return `<button class="mi" data-m="${m[0]}"><span class="ic">${m[3]}</span><span class="nm">${m[1]}<small>${m[2]}${b?` · terbaik ${b.p}%`:""}</small></span>${w?`<span class="cnt">${w}</span>`:b?`<svg viewBox="0 0 100 100">${CUP(TC[b.t][0])}</svg>`:r?`<span style="color:var(--good);font-weight:900">✓</span>`:""}</button>`}).join("");
 $("tiles").innerHTML=C.map((x,i)=>`<button class="tile" data-i="${i}" aria-current="${i===sel}" style="--c1:${x.c[0]};--c2:${x.c[1]}" aria-label="Bab ${i+1}: ${esc(x.n)}"><svg viewBox="0 0 200 200" aria-hidden="true">${EMB[x.e]}</svg><small>BAB ${i+1}</small><b>${esc(x.s)}</b><span class="bar"><i style="width:${Math.round(chProg(i)*100)}%"></i></span></button>`).join("");
}
$("tiles").addEventListener("click",e=>{const t=e.target.closest(".tile");if(!t)return;sel=+t.dataset.i;drawHome();$("tiles").children[sel].focus();if(innerWidth<640)$("hTitle").scrollIntoView({behavior:"smooth",block:"center"})});
$("hMs").addEventListener("click",e=>{const b=e.target.closest(".mi");if(b)start(sel,b.dataset.m)});
document.addEventListener("keydown",e=>{if($("home").hidden||!e.target.closest(".tile"))return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){sel=(sel+(e.key==="ArrowRight"?1:C.length-1))%C.length;drawHome();$("tiles").children[sel].focus();e.preventDefault()}});

function show(id){["home","game","done"].forEach(x=>$(x).hidden=x!==id);try{window.scrollTo({top:0})}catch(e){}}
function start(ch,m){sel=ch;G={ch,m,xp:0,ok:0,n:0,hearts:null,tm:null};show("game");$("gName").textContent=`Bab ${ch+1} · ${MS.find(x=>x[0]===m)[1]}`;hud();({notes,match,order,quiz,boss,ulang})[m]()}
function hud(){$("gXp").textContent=`+${G.xp} XP`;$("gHearts").textContent=G.hearts==null?"":"♥".repeat(G.hearts)+"♡".repeat(3-G.hearts)}
const prog=p=>{$("gProg").style.width=p+"%"};
function award(ok){G.n++;snd(ok);if(ok){G.ok++;G.xp+=10;const f=document.createElement("div");f.className="xpf";f.textContent="+10 XP";document.body.appendChild(f);setTimeout(()=>f.remove(),900)}hud()}
const A=h=>{$("arena").innerHTML=h};
$("quit").addEventListener("click",()=>{clearInterval(G&&G.tm);show("home");drawHome()});
function finish(){
 clearInterval(G.tm);const p=G.n?Math.round(G.ok/G.n*100):0,t=trophyOf(p),k=G.ch+"-"+G.m;
 save.xp+=G.xp;if(G.m!=="ulang"){const b=save.best[k];if(!b||p>b.p)save.best[k]={p,t}}DB.set(save);
 show("done");$("dCup").innerHTML=CUP(TC[t][0]);$("dTitle").textContent=G.m==="ulang"?"Sesi ulang kaji selesai!":`Misi selesai! Trofi ${TC[t][1]}`;
 const left=(save.wrong[G.ch]||[]).length;
 $("dMsg").textContent=(p>=90?"Hebat! Kamu sudah kuasai misi ini.":p>=70?"Bagus! Main lagi untuk trofi emas (90% ke atas).":"Tak apa, ini latihan. Baca semula Kad Ilmu bab ini, kemudian cuba lagi.")+(left?` Ada ${left} soalan dalam senarai Ulang Soalan Salah.`:"");
 $("dStats").innerHTML=`<div><b>${p}%</b>Ketepatan</div><div><b>+${G.xp}</b>XP</div>`;
}
$("dAgain").addEventListener("click",()=>start(G.ch,G.m==="ulang"&&!(save.wrong[G.ch]||[]).length?"quiz":G.m));
$("dHome").addEventListener("click",()=>{show("home");drawHome()});

const fig=(f)=>f&&window.FIG[f[0]]?`<div class="figbox">${window.FIG[f[0]](f[1]||[])}</div>`:"";
const tbl=t=>t?`<div class="scroll"><table class="dt"><tr>${t[0].map(h=>`<th>${tx(h)}</th>`).join("")}</tr>${t.slice(1).map(r=>`<tr>${r.map(d=>`<td>${tx(d)}</td>`).join("")}</tr>`).join("")}</table></div>`:"";

function notes(){const c=C[G.ch];let i=0;
 const draw=()=>{prog((i+1)/c.notes.length*100);const [t,pts,f]=c.notes[i];
  A(`${i===0&&c.kod?`<p class="kod">Kod rahsia: ${c.kod}</p>`:""}<div class="note"><div class="n">KAD ${i+1} DARIPADA ${c.notes.length}</div><h3>${tx(t)}</h3>${fig(f)}<ul>${pts.map(p=>`<li>${tx(p)}</li>`).join("")}</ul></div>
  <div class="nav"><button class="btn sec" id="pv" ${i===0?"disabled style=opacity:.4":""}>← SEBELUM</button><button class="btn" id="nx">${i===c.notes.length-1?"SAYA DAH FAHAM":"SETERUSNYA →"}</button></div>`);
  $("pv").addEventListener("click",()=>{if(i>0){i--;draw()}});
  $("nx").addEventListener("click",()=>{if(i<c.notes.length-1){i++;draw()}else{if(!save.read[G.ch]){save.read[G.ch]=1;save.xp+=20;DB.set(save)}show("done");$("dCup").innerHTML=CUP("#7cc4ff");$("dTitle").textContent="Kad Ilmu selesai!";$("dMsg").textContent="Sekarang uji diri dengan Padankan, Kuiz dan Cabaran Bos.";$("dStats").innerHTML=`<div><b>${c.notes.length}</b>Kad dibaca</div><div><b>+20</b>XP (kali pertama)</div>`}});
  $("nx").focus({preventScroll:true})};
 draw();
}
function match(){const P=C[G.ch].match,L=shuf(P.map((p,i)=>i)),R=shuf(P.map((p,i)=>i));let pick=null,done=0;
 A(`<h2>Padankan istilah dengan maksudnya</h2><p class="lead">Tekan istilah di kiri, kemudian tekan maksudnya di kanan.</p><div class="mgrid"><div class="mcol" id="ml">${L.map(i=>`<button class="ch" data-i="${i}">${tx(P[i][0])}</button>`).join("")}</div><div class="mcol" id="mr">${R.map(i=>`<button class="ch" data-i="${i}">${tx(P[i][1])}</button>`).join("")}</div></div>`);
 prog(0);
 $("ml").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;$("ml").querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");pick=b});
 $("mr").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;if(!pick){$("ml").classList.add("shake");setTimeout(()=>$("ml").classList.remove("shake"),400);return}
  const ok=pick.dataset.i===b.dataset.i;award(ok);
  if(ok){[pick,b].forEach(x=>{x.classList.remove("sel");x.classList.add("ok");x.disabled=true});pick=null;done++;prog(done/P.length*100);if(done===P.length)setTimeout(finish,600)}
  else{b.classList.add("no","shake");setTimeout(()=>b.classList.remove("no","shake"),450)}});
}
function order(){const [title,items]=C[G.ch].order;G.hearts=3;hud();let need=0;const pool=shuf(items.map((s,i)=>i));
 const draw=()=>{prog(need/items.length*100);
  A(`<h2>${esc(title)}</h2><p class="lead">Tekan satu demi satu ikut urutan yang betul.${C[G.ch].kod?` Petunjuk: ${C[G.ch].kod}`:""}</p>
  <div class="slots">${items.map((s,i)=>`<div class="slot ${i<need?"f":""}"><i>${i+1}</i>${i<need?tx(s):""}</div>`).join("")}</div>
  <div class="pool" id="pl">${pool.filter(i=>i>=need).map(i=>`<button class="ch" data-i="${i}">${tx(items[i])}</button>`).join("")}</div>`);
  $("pl").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b)return;const i=+b.dataset.i;
   if(i===need){award(true);need++;if(need===items.length)setTimeout(finish,500);else draw()}
   else{award(false);G.hearts--;hud();b.classList.add("no","shake");setTimeout(()=>b.classList.remove("no","shake"),400);
    if(G.hearts<=0){A(`<h2>Nyawa habis!</h2><p class="lead">Yang seterusnya sepatutnya: <b>${tx(items[need])}</b>.</p><div class="nav"><button class="btn" id="rt">CUBA LAGI</button><button class="btn sec" id="hm">BACA KAD ILMU</button></div>`);$("rt").addEventListener("click",()=>start(G.ch,"order"));$("hm").addEventListener("click",()=>start(G.ch,"notes"))}}})};
 draw();
}
function markWrong(qi,ok){const w=new Set(save.wrong[G.ch]||[]);if(ok){if(G.m==="ulang")w.delete(qi)}else w.add(qi);save.wrong[G.ch]=[...w];DB.set(save)}
const norm=v=>String(v).toLowerCase().replace(/[−–]/g,"-").replace(/,/g,".").replace(/[^0-9.\-\/]/g,"");
const same=(u,a)=>{const x=norm(u),y=norm(a);if(!x)return false;if(x===y)return true;const f=t=>t.includes("/")?t.split("/").reduce((p,q)=>p/q):parseFloat(t);const n1=f(x),n2=f(y);return isFinite(n1)&&isFinite(n2)&&Math.abs(n1-n2)<1e-9};
function mcq({top,item,qi,next,timed}){
 const [tp,q,opts,expl,ex]=item,x=ex||{},sec=(x.fig||x.tbl)?45:(Array.isArray(opts)?25:40);
 const isian=!Array.isArray(opts),bp=!isian&&opts.length===2,right=isian?opts.a[0]:opts[0];
 const o=isian?[]:bp?["Betul","Palsu"]:shuf(opts);
 const head=`${top}${timed?'<div class="timer"><i id="tbar"></i></div>':""}<div style="margin-bottom:8px"><span class="tag tp">TP${tp}</span>${tp>=4?'<span class="tag k">KBAT</span>':""}${bp?'<span class="tag tp">Betul / Palsu</span>':isian?'<span class="tag tp">Jawapan isian</span>':""}</div>${fig(x.fig)}${tbl(x.tbl)}<h2>${tx(q)}</h2>`;
 const body=isian?`<form class="isi" id="isf"><input id="isv" inputmode="decimal" autocomplete="off" placeholder="Jawapan" aria-label="Jawapan">${opts.u?`<span class="u">${esc(opts.u)}</span>`:""}<button class="btn" id="isb">SEMAK</button></form><p class="lead" style="margin:8px 0 0;font-size:14px">Tulis nombor sahaja. Nombor negatif guna tanda -, pecahan guna /, contoh 3/4.</p>`:`<div class="opts" id="op">${o.map((v,i)=>`<button class="ch" data-i="${i}"><b style="margin-right:8px">${"ABCD"[i]}</b>${tx(v)}</button>`).join("")}</div>`;
 A(head+body+'<div id="fbx"></div>');
 let done=false;
 const resolve=(pick,btn)=>{if(done)return;done=true;clearInterval(G.tm);
  const ok=pick!=null&&(isian?opts.a.some(a=>same(pick,a)):pick===right);award(ok);markWrong(qi,ok);
  if(isian){$("isv").disabled=true;$("isb").disabled=true;$("isv").classList.add(ok?"ok":"no")}
  else{[...$("op").children].forEach(b=>{b.disabled=true;if(o[+b.dataset.i]===right)b.classList.add("ok")});if(btn&&!ok)btn.classList.add("no","shake")}
  $("fbx").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Tepat!":pick==null?"Masa tamat!":"Belum tepat."}</b><div>${ok?"":`Jawapan: <b>${tx(right)}${isian&&opts.u?" "+esc(opts.u):""}</b>. `}${tx(expl||"")}</div><div class="r"><button class="btn" id="nx">TERUSKAN</button></div></div>`;
  $("nx").focus({preventScroll:true});$("nx").addEventListener("click",next)};
 if(isian){$("isf").addEventListener("submit",e=>{e.preventDefault();const v=$("isv").value;if(!norm(v)){$("isv").focus();return}resolve(v,null)});$("isv").focus({preventScroll:true})}
 else $("op").addEventListener("click",e=>{const b=e.target.closest(".ch");if(b)resolve(o[+b.dataset.i],b)});
 if(timed){let t=sec;const bar=$("tbar");G.tm=setInterval(()=>{t-=.1;bar.style.width=Math.max(0,t/sec*100)+"%";if(t<=0)resolve(null,null)},100)}
}
function runSet(idx,timed,label){let k=0;const bank=C[G.ch].q;
 const nx=()=>{if(k===idx.length)return finish();prog(k/idx.length*100);const qi=idx[k];k++;
  mcq({top:`<div class="lead">${label} ${k} daripada ${idx.length}</div>`,item:bank[qi],qi,next:nx,timed})};
 nx();
}
function quiz(){runSet(shuf(C[G.ch].q.map((x,i)=>i)).slice(0,10),false,"Soalan")}
function boss(){const b=C[G.ch].q,hi=shuf(b.map((x,i)=>i).filter(i=>b[i][0]>=4)),lo=shuf(b.map((x,i)=>i).filter(i=>b[i][0]<4));runSet(shuf(hi.slice(0,5).concat(lo).slice(0,8)),true,"Pusingan bos")}
function ulang(){const w=shuf(save.wrong[G.ch]||[]).filter(i=>C[G.ch].q[i]).slice(0,10);if(!w.length){start(G.ch,"quiz");return}runSet(w,false,"Ulang soalan")}
drawHome();
}
