/* Enjin Quest: dikongsi oleh semua subjek. Data bab dalam window.B, rajah dalam window.FIG, mini-game dalam window.GAMES. */
{
const C=window.B,SUBJ=window.SUBJ||{key:"sainsT1Quest",name:"Sains"},EMB=window.EMB||{},GAMES=window.GAMES||{};
const $=id=>document.getElementById(id);
const KID=!!SUBJ.kid,BAB=SUBJ.bab||"Bab";if(KID)document.body.classList.add("kid");
/* baca kuat (sekolah rendah) */
const plain=h=>{const d=document.createElement("div");d.innerHTML=String(h);d.querySelectorAll(".bi").forEach(x=>x.remove());return d.textContent.replace(/\s+/g," ").trim()};
function say(t,btn){if(window.sayMs)return window.sayMs(plain(t),btn);try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(plain(t).replace(/×/g," darab ").replace(/÷/g," bahagi ").replace(/=/g," sama dengan ").replace(/RM ?(\d)/g,"R M $1"));const v=S.getVoices(),pk=v.find(x=>/^ms/i.test(x.lang))||v.find(x=>/^id/i.test(x.lang));if(pk){u.voice=pk;u.lang=pk.lang}else u.lang="ms-MY";u.rate=.9;S.speak(u)}catch(e){}}
const SPK=`<button class="spk" type="button" aria-label="Dengar soalan"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg> <span class="spl">Dengar</span></button>`;
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".spk");if(!b)return;const box=b.closest("[data-say]")||document.getElementById("arena");say(box.dataset.say||box.textContent,b)});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const ymd=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
let actx;
function snd(kind){if(typeof kind==="string"&&SFXK.includes(kind))return sfx(kind);try{actx=actx||new AudioContext();const t=actx.currentTime,seq=kind===true||kind==="ok"?[[520,1040,.12]]:kind==="win"?[[523,523,.1],[659,659,.1],[784,784,.1],[1046,1046,.25]]:kind==="hit"?[[180,90,.18]]:[[160,120,.25]];let at=t;
 seq.forEach(([a,b,d])=>{const o=actx.createOscillator(),g=actx.createGain();o.type=kind===false||kind==="no"||kind==="hit"?"sawtooth":"triangle";o.frequency.setValueAtTime(a,at);o.frequency.exponentialRampToValueAtTime(b,at+d);g.gain.setValueAtTime(.07,at);g.gain.exponentialRampToValueAtTime(.001,at+d+.05);o.connect(g).connect(actx.destination);o.start(at);o.stop(at+d+.06);at+=d})}catch(e){}}
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k)||"null");return v&&typeof v==="object"?v:d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* simpanan subjek */
const save=LS.get(SUBJ.key,{});["best","read","wrong","beat","arked","cards","story","ghost"].forEach(k=>save[k]=save[k]||{});save.xp=save.xp||0;
const putS=()=>LS.set(SUBJ.key,save);
/* profil dikongsi semua subjek */
const PF=LS.get("belajarProfil",{});PF.coins=PF.coins||0;PF.items=PF.items||["c0","c1"];PF.eq=PF.eq||{c:"c0",h:"",p:""};PF.days=PF.days||[];PF.daily=PF.daily||{};PF.badges=PF.badges||{};
PF.st=Object.assign({correct:0,run:0,bestRun:0,games:0,bosses:0,duels:0,arked:0,gold:0,dailyAll:0},PF.st||{});
const putP=()=>LS.set("belajarProfil",PF);

/* istilah BI */
const GL=(()=>{const m=new Map();C.forEach(c=>(c.gl||[]).forEach(([bm,bi])=>{if(bm.toLowerCase()!==bi.toLowerCase()&&!m.has(bm.toLowerCase()))m.set(bm.toLowerCase(),[bm,bi])}));return [...m.values()].sort((a,b)=>b[0].length-a[0].length).map(([bm,bi])=>[new RegExp("(^|[^\\p{L}])("+bm.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","giu"),bi])})();
function tx(s){let h=esc(s);if(!save.bi)return h;const tok=[];GL.forEach(([re,bi])=>{h=h.replace(re,(m,pre,w)=>{tok.push(`${w} <i class="bi">(${esc(bi)})</i>`);return pre+"\u0001"+(tok.length-1)+"\u0002"})});return h.replace(/\u0001(\d+)\u0002/g,(m,i)=>tok[+i])}

const CUP=c=>`<path d="M30 18h40v22a20 20 0 0 1-40 0z" fill="${c}" stroke="#fff" stroke-width="3"/><path d="M30 24H18a12 12 0 0 0 12 16M70 24h12a12 12 0 0 1-12 16" stroke="${c}" stroke-width="5" fill="none"/><path d="M44 60h12v12H44z" fill="${c}"/><rect x="32" y="72" width="36" height="10" rx="3" fill="${c}" stroke="#fff" stroke-width="2"/>`;
const TC={gold:["#ffc83d","Emas"],silver:["#d8e2f5","Perak"],bronze:["#d98a4b","Gangsa"]};
const trophyOf=p=>p>=90?"gold":p>=70?"silver":"bronze";
const FLAME=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 0 3 2 4 3 4-1-3-1-6 0-9z" fill="#ff8a3d"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd23f"/></svg>`;
const COIN=`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#ffc83d" stroke="#fff" stroke-width="1.5"/><path d="M12 6v12M9 9h5a2 2 0 0 1 0 4h-4a2 2 0 0 0 0 4h5" stroke="#7a4a00" stroke-width="1.8" fill="none"/></svg>`;
const LOCK=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="#fff"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="2.4" fill="none"/></svg>`;

/* ===== avatar dan kedai ===== */
const PAL=[["c0","Oren",0,"#ff8a1f","#7b3cff"],["c1","Biru",0,"#2ec4ff","#ff3d7f"],["c2","Hijau",40,"#9be15d","#1f5eff"],["c3","Emas",60,"#ffd23f","#e53935"],["c4","Ungu",60,"#b06bff","#2ee59d"],["c5","Merah jambu",80,"#ff6fb5","#1b2a6b"]];
const HATS=[["h5","Cermin mata",40],["h1","Topi keledar",50],["h2","Topi graduasi",80],["h4","Topi koboi",100],["h3","Mahkota",150]];
const PETS=[["p2","Kucing",90],["p1","Penyu",120],["p3","Robot kecil",140],["p4","Naga kecil",200]];
function avatar(eq){eq=eq||PF.eq;const p=PAL.find(x=>x[0]===eq.c)||PAL[0],[,, ,h,b]=p,K="#0c1730";
 const hat={h1:`<path d="M16 20Q34-2 52 20z" fill="#ffd23f" stroke="${K}" stroke-width="2.5"/><rect x="12" y="18" width="44" height="5" rx="2" fill="#ffd23f" stroke="${K}" stroke-width="2"/>`,
  h2:`<path d="M8 12L34 3 60 12 34 21z" fill="#1b1f3a" stroke="#fff" stroke-width="1.5"/><path d="M56 13v10" stroke="#ffc83d" stroke-width="2.5"/><circle cx="56" cy="24" r="2.5" fill="#ffc83d"/>`,
  h3:`<path d="M17 19V6l8 6 9-10 9 10 8-6v13z" fill="#ffc83d" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="34" cy="13" r="2.5" fill="#ff4f6d"/>`,
  h4:`<ellipse cx="34" cy="18" rx="28" ry="5" fill="#8a5a2b" stroke="${K}" stroke-width="2"/><path d="M22 18V8q12-6 24 0v10z" fill="#a06b35" stroke="${K}" stroke-width="2"/>`,
  h5:`<g fill="none" stroke="${K}" stroke-width="3"><circle cx="27" cy="30" r="6" fill="rgba(255,255,255,.25)"/><circle cx="41" cy="30" r="6" fill="rgba(255,255,255,.25)"/><path d="M33 30h2"/></g>`}[eq.h]||"";
 const pet={p1:`<ellipse cx="70" cy="80" rx="9" ry="6" fill="#2ea86b" stroke="${K}" stroke-width="2"/><circle cx="79" cy="77" r="3.5" fill="#7fd99a" stroke="${K}" stroke-width="1.5"/><path d="M64 79h12M68 75v9M73 75v9" stroke="#1f7a4c" stroke-width="1.2"/>`,
  p2:`<ellipse cx="70" cy="82" rx="8" ry="6" fill="#ffb066" stroke="${K}" stroke-width="2"/><circle cx="72" cy="72" r="6" fill="#ffb066" stroke="${K}" stroke-width="2"/><path d="M67 68l1-6 3 4M74 66l3-4 1 6" fill="#ffb066" stroke="${K}" stroke-width="1.5"/><circle cx="70" cy="72" r="1" fill="${K}"/><circle cx="74" cy="72" r="1" fill="${K}"/>`,
  p3:`<rect x="63" y="74" width="14" height="13" rx="3" fill="#c9d6ff" stroke="${K}" stroke-width="2"/><rect x="65" y="64" width="10" height="9" rx="2" fill="#c9d6ff" stroke="${K}" stroke-width="2"/><path d="M70 64v-4" stroke="${K}" stroke-width="2"/><circle cx="70" cy="59" r="2" fill="#ff4f6d"/><circle cx="68" cy="68" r="1.2" fill="#3d8bff"/><circle cx="72" cy="68" r="1.2" fill="#3d8bff"/>`,
  p4:`<path d="M62 86q2-14 12-14 6 0 6 6-4 0-6 4 4 2 4 4z" fill="#2ee59d" stroke="${K}" stroke-width="2"/><path d="M68 74l-6-8 9 3z" fill="#7fffc4" stroke="${K}" stroke-width="1.5"/><circle cx="76" cy="76" r="1.2" fill="${K}"/>`}[eq.p]||"";
 return `<rect x="18" y="16" width="32" height="28" rx="4" fill="${h}" stroke="${K}" stroke-width="2.5"/><rect x="22" y="24" width="24" height="10" rx="3" fill="${K}"/><rect x="25" y="26" width="5" height="5" fill="#7ff"/><rect x="38" y="26" width="5" height="5" fill="#7ff"/>${eq.h==="h5"?hat:""}
<rect x="16" y="46" width="36" height="24" rx="3" fill="${b}" stroke="${K}" stroke-width="2.5"/><rect x="7" y="47" width="9" height="20" rx="3" fill="${h}" stroke="${K}" stroke-width="2.5"/><rect x="52" y="47" width="9" height="20" rx="3" fill="${h}" stroke="${K}" stroke-width="2.5"/>
<rect x="19" y="70" width="12" height="18" rx="2" fill="#3b4a6b" stroke="${K}" stroke-width="2.5"/><rect x="37" y="70" width="12" height="18" rx="2" fill="#3b4a6b" stroke="${K}" stroke-width="2.5"/>${eq.h!=="h5"?hat:""}${pet}`}
const AVS=(eq,cls)=>`<svg viewBox="0 0 84 90" class="${cls||""}" aria-hidden="true">${avatar(eq)}</svg>`;

/* ===== streak, misi harian, lencana ===== */
function markDay(){const t=ymd();if(!PF.days.includes(t)){PF.days.push(t);PF.days=PF.days.slice(-90)}}
function streak(){const s=new Set(PF.days),d=new Date();if(!s.has(ymd(d)))d.setDate(d.getDate()-1);let n=0;while(s.has(ymd(d))){n++;d.setDate(d.getDate()-1)}return n}
const DDEF={betul:[10,"Jawab 10 soalan dengan betul"],kad:[1,"Baca 1 set Kad Ilmu"],game:[1,"Main 1 mini-game atau makmal"],bos:[1,"Lawan 1 bos"],arked:[1,"Main 1 Arked Pantas"],memori:[1,"Selesaikan 1 Kad Memori"]};
function daily(){const t=ymd();if(PF.daily.date!==t){let h=7;for(const c of t)h=(h*31+c.charCodeAt(0))%100003;const pool=["kad","game","bos","arked","memori"],pick=[];while(pick.length<2){pick.push(pool.splice(h%pool.length,1)[0]);h=Math.floor(h/5)+11}PF.daily={date:t,m:["betul",...pick],c:{},claimed:[]};putP()}return PF.daily}
function bump(k,n){const d=daily();d.c[k]=(d.c[k]||0)+(n||1);putP()}
const dailyDone=()=>{const d=daily();return d.m.filter(k=>(d.c[k]||0)>=DDEF[k][0]).length};
const BADGES=[["pertama","Langkah Pertama","Jawab satu soalan dengan betul",s=>s.correct>=1],["betul50","Rajin Menjawab","50 jawapan betul",s=>s.correct>=50],["betul200","Pakar Soalan","200 jawapan betul",s=>s.correct>=200],["combo10","Combo 10","10 jawapan betul berturut-turut",s=>s.bestRun>=10],["streak3","Api Kecil","Belajar 3 hari berturut-turut",()=>streak()>=3],["streak7","Api Marak","Belajar 7 hari berturut-turut",()=>streak()>=7],["bos1","Penumpas Bos","Tewaskan bos pertama",s=>s.bosses>=1],["bos5","Wira Pulau","Tewaskan 5 bos",s=>s.bosses>=5],["emas5","Pengumpul Emas","Dapat 5 trofi emas",s=>s.gold>=5],["saintis","Penjelajah Makmal","Selesaikan 5 mini-game",s=>s.games>=5],["arked20","Jari Pantas","Skor 20 dalam Arked Pantas",s=>s.arked>=20],["duel","Lawan Setanding","Main mod 2 pemain",s=>s.duels>=1],["misi","Misi Selesai","Siapkan semua misi harian",s=>s.dailyAll>=1]];
const BADGE_SVG=(on)=>`<svg viewBox="0 0 54 54" aria-hidden="true"><path d="M27 3l7 5 9-1 2 9 7 6-4 8 2 9-9 3-4 8-9-3-9 3-4-8-9-3 2-9-4-8 7-6 2-9 9 1z" fill="${on?"#ffc83d":"#55628a"}" stroke="#fff" stroke-width="2"/><path d="M19 28l6 6 11-12" stroke="${on?"#7a4a00":"#c9d1ea"}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
function checkBadges(){BADGES.forEach(([k,n,,f])=>{if(!PF.badges[k]&&f(PF.st)){PF.badges[k]=ymd();PF.coins+=25;putP();toast(`Lencana baharu: ${n}! +25 syiling`);snd("win")}})}

let tT;function toast(m){const t=$("toast");t.textContent=m;t.hidden=false;clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,2800)}


/* ===== muzik latar: dicipta dengan Web Audio, tiada fail muzik ===== */
const THEMES={
 peta:{bpm:108,m:[72,0,76,79,76,0,72,74,76,0,79,81,79,0,76,0,74,0,77,81,79,0,77,76,74,72,74,76,72,0,0,0],b:[48,0,55,0,48,0,55,0,45,0,52,0,45,0,52,0,41,0,48,0,41,0,48,0,43,0,50,0,43,0,50,0],k:"x...x...",h:".x.x"},
 main:{bpm:124,m:[79,79,83,86,83,79,81,0,79,79,83,86,88,86,83,0,81,81,84,88,86,84,83,81,79,83,81,79,78,79,0,0],b:[43,55,43,55,43,55,43,55,40,52,40,52,40,52,40,52,36,48,36,48,36,48,36,48,38,50,38,50,38,50,38,50],k:"x...x.x.",h:"xxxx"},
 bos:{bpm:144,m:[69,0,72,69,76,0,74,72,71,0,74,71,77,0,76,74,69,72,76,81,80,0,76,0,77,76,74,72,71,68,69,0],b:[45,45,57,45,45,45,57,45,43,43,55,43,43,43,55,43,41,41,53,41,41,41,53,41,40,40,52,40,44,44,52,44],k:"x.x.x.x.",h:"xxxx"}};
const MUS={theme:null,timer:null,step:0,next:0,gain:null};
if(PF.music===undefined)PF.music=true;
function mctx(){try{actx=actx||new AudioContext();if(actx.state==="suspended")actx.resume();if(!MUS.gain){MUS.gain=actx.createGain();MUS.gain.gain.value=.05;MUS.gain.connect(actx.destination)}return actx}catch(e){return null}}
function mtone(f,t,d,type,v){const o=actx.createOscillator(),g=actx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(MUS.gain);o.start(t);o.stop(t+d+.02)}
let NB=null;function mnoise(t,d,v){if(!NB){NB=actx.createBuffer(1,actx.sampleRate*.1,actx.sampleRate);const c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=actx.createBufferSource(),g=actx.createGain(),f=actx.createBiquadFilter();f.type="highpass";f.frequency.value=6000;s.buffer=NB;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(MUS.gain);s.start(t);s.stop(t+d+.02)}
const hz=n=>440*Math.pow(2,(n-69)/12);
function mtick(){const th=THEMES[MUS.theme];if(!th||!actx)return;const st=60/th.bpm/2;
 while(MUS.next<actx.currentTime+.2){const i=MUS.step%32,t=MUS.next;
  if(th.m[i])mtone(hz(th.m[i]),t,st*.9,"square",.5);if(th.b[i])mtone(hz(th.b[i]),t,st*.95,"triangle",.9);
  if(th.k[i%8]==="x"){const o=actx.createOscillator(),g=actx.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(1.2,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(MUS.gain);o.start(t);o.stop(t+.16)}
  if(th.h[i%4]==="x")mnoise(t,.03,.35);
  MUS.next+=st;MUS.step++}}
function music(name){if(!PF.music||document.hidden){clearInterval(MUS.timer);MUS.theme=null;return}if(!mctx()||MUS.theme===name)return;MUS.theme=name;MUS.step=0;MUS.next=actx.currentTime+.08;clearInterval(MUS.timer);MUS.timer=setInterval(mtick,40);mtick()}
function musicOff(){clearInterval(MUS.timer);MUS.theme=null}
let wantTheme="peta";const playWanted=()=>music(wantTheme);
document.addEventListener("pointerdown",()=>{if(PF.music&&!MUS.theme)playWanted()},{passive:true});
document.addEventListener("keydown",()=>{if(PF.music&&!MUS.theme)playWanted()});
document.addEventListener("visibilitychange",()=>{if(document.hidden)musicOff();else if(PF.music)playWanted()});
function setTheme(n){wantTheme=n;if(MUS.theme)music(n)}
$("btnMus").addEventListener("click",()=>{PF.music=!PF.music;putP();if(PF.music)playWanted();else musicOff();refreshMus()});
function refreshMus(){$("btnMus").setAttribute("aria-pressed",!!PF.music);$("btnMus").textContent="Muzik: "+(PF.music?"Hidup":"Mati")}
/* ===== peta dan panel bab ===== */
const beaten=i=>!!save.beat[i]||((save.best[i+"-boss"]||{}).p>=60);
const unlocked=i=>!!save.free||i===0||beaten(i-1);
const starsOf=i=>(save.read[i]?1:0)+(((save.best[i+"-quiz"]||{}).p||0)>=70?1:0)+(beaten(i)?1:0);
let sel=Math.max(0,C.findIndex((c,i)=>unlocked(i)&&!beaten(i)));if(sel<0)sel=0;
function refreshTop(){const lv=Math.floor(save.xp/150)+1,pct=Math.round(save.xp%150/150*100);
 $("lvNum").textContent=lv;$("lvRing").style.setProperty("--p",pct+"%");$("xpTxt").textContent=save.xp+" XP";$("lvTxt").textContent=`Tahap ${lv}`;
 $("stStreak").textContent=streak();$("stCoins").textContent=PF.coins;$("topAv").innerHTML=avatar();
 $("dailyN").textContent=dailyDone()+"/3";$("badgeN").textContent=Object.keys(PF.badges).length+"/"+BADGES.length;
 $("btnMode").setAttribute("aria-pressed",!!save.free);$("btnMode").textContent=save.free?"Mod Bebas":"Mod Pengembaraan";
 refreshMus();$("biT").setAttribute("aria-pressed",!!save.bi);$("biT").textContent="Istilah BI: "+(save.bi?"Hidup":"Mati")}
function drawMap(){const n=C.length,box=$("map").parentElement,W=Math.max(300,box.clientWidth||900),cols=W<520?3:W<860?4:5,cw=W/cols,RH=W<520?166:190,TOP=86,rows=Math.ceil(n/cols),H=TOP+rows*RH+24;
 const rnd=k=>{const x=Math.sin(k*9301+49297)*233280;return x-Math.floor(x)};
 const P=C.map((c,i)=>{const r=Math.floor(i/cols),k=i%cols,col=r%2?cols-1-k:k;return [Math.round(cw*(col+.5)+(rnd(i)-.5)*cw*.18),Math.round(TOP+r*RH+RH*.42+(rnd(i+7)-.5)*34)]});
 let d=`M${P[0][0]} ${P[0][1]}`;for(let i=1;i<n;i++){const [x0,y0]=P[i-1],[x1,y1]=P[i];if(Math.abs(y1-y0)>RH*.5){const sx=x0>W/2?1:-1,bx=x0+sx*cw*.55;d+=` C${bx} ${y0} ${bx} ${y1} ${x1} ${y1}`}else d+=` C${(x0+x1)/2} ${y0-30} ${(x0+x1)/2} ${y1+30} ${x1} ${y1}`}
 /* daratan, ombak dan hiasan */
 const blob=(x,y,rx,ry,k)=>{let p="";for(let a=0;a<12;a++){const t=a/12*Math.PI*2,f=.82+rnd(k*31+a)*.3;p+=(a?"L":"M")+(x+Math.cos(t)*rx*f).toFixed(1)+" "+(y+Math.sin(t)*ry*f).toFixed(1)}return p+"z"};
 const palm=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0q2-14 6-26" stroke="#8a5a2b" stroke-width="3" fill="none"/><path d="M6-26q-12-4-18 4M6-26q12-6 18 2M6-26q-4-10-14-10M6-26q6-12 16-10" stroke="#2fbf71" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
 const mtn=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-22 0l14-26 8 10 8-16 16 32z" fill="#7a6a9a"/><path d="M-8-26l4 7-4 2-3-4zM8-32l5 10-5 2-4-5z" fill="#fff"/></g>`;
 let land="",deco="";P.forEach(([x,y],i)=>{const lk=!unlocked(i);land+=`<path d="${blob(x,y+12,cw*.47,62,i)}" fill="#e8cf8f" opacity=".95"/><path d="${blob(x,y+8,cw*.41,53,i+50)}" fill="${lk?"#3d5a4a":"#3fa86a"}"/>`;
  const sd=rnd(i+3)>.5?1:-1;deco+=rnd(i+11)>.45?palm(x+sd*cw*.3,y+30,.9):mtn(x+sd*cw*.28,y+34,.8);if(lk)deco+=`<g opacity=".75"><ellipse cx="${x-18}" cy="${y-6}" rx="34" ry="16" fill="#cfd8f0"/><ellipse cx="${x+14}" cy="${y+2}" rx="38" ry="18" fill="#e6ecfb"/></g>`});
 let waves="";for(let i=0;i<Math.round(W*H/9000);i++){const x=rnd(i+400)*W,y=TOP-30+rnd(i+900)*(H-TOP+20);waves+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q6-5 12 0t12 0" stroke="rgba(160,210,255,.35)" stroke-width="2" fill="none"/>`}
 const comp=`<g transform="translate(${W-40},${H-40})"><circle r="26" fill="rgba(5,10,38,.6)" stroke="#f5c95c" stroke-width="2"/><path d="M0-22l5 18-5 4-5-4zM0 22l5-18-5-4-5 4z" fill="#f5c95c"/><path d="M-22 0l18-5 4 5-4 5zM22 0l-18-5-4 5 4 5z" fill="#fff1b8" opacity=".7"/><text y="-30" fill="#f5c95c" font-size="11" font-weight="900" text-anchor="middle" font-family="Chakra Petch">U</text></g>`;
 const ttl=`<g transform="translate(${W/2},40)"><path d="M-130 -18h260l-14 18 14 18h-260l14-18z" fill="#f5c95c"/><path d="M-118 -14h236v28h-236z" fill="#fff1b8"/><text y="7" fill="#3a2600" font-family="Cinzel,serif" font-weight="900" font-size="${W<420?15:18}" text-anchor="middle">PETA ${esc((SUBJ.name||"").toUpperCase())}</text></g>`;
 const done=C.filter((c,i)=>beaten(i)).length;
 $("map").style.width=W+"px";$("map").style.height=H+"px";
 $("map").innerHTML=`<svg class="route" viewBox="0 0 ${W} ${H}" aria-hidden="true">${waves}${land}<path d="${d}" fill="none" stroke="#5a3a12" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff1b8" stroke-width="4" stroke-dasharray="1 11" stroke-linecap="round"/>${deco}${comp}${ttl}<text x="18" y="${H-14}" fill="#fff1b8" font-size="13" font-weight="800" font-family="Nunito">${done}/${n} bos ditumpaskan</text></svg>`+
 C.map((c,i)=>{const lk=!unlocked(i),st=starsOf(i);return `<button class="isl${lk?" lock":""}" data-i="${i}" aria-current="${i===sel}" style="left:${P[i][0]}px;top:${P[i][1]}px;--c1:${c.c[0]};--c2:${c.c[1]}" aria-label="${BAB} ${i+1}: ${esc(c.n)}${lk?" (terkunci)":""}">${i===sel?AVS(null,"here"):""}<span class="disc"><span class="num">${i+1}</span><svg viewBox="0 0 200 200">${EMB[c.e]||""}</svg>${lk?`<span class="lk">${LOCK}</span>`:""}</span><span class="stars">${"★".repeat(st)}<span class="o">${"★".repeat(3-st)}</span></span><span class="nm">${esc(c.s)}</span></button>`}).join("");
 }
let _mw=0;addEventListener("resize",()=>{const w=$("map").parentElement.clientWidth;if(Math.abs(w-_mw)>30&&!$("home").hidden){_mw=w;drawMap()}});
function missions(ch){const c=C[ch],g=[];
 g.push(["Belajar",[["notes","Kad Ilmu","Nota ringkas dan rajah","i"],...(c.label?[["label","Label Rajah","Seret nama ke bahagian rajah","✎"]]:[]),...(c.lab||[]).filter(k=>GAMES[k]).map(k=>["lab:"+k,GAMES[k].t,GAMES[k].d,"⚗"])]]);
 if(c.eks&&window.EKS){const ex=c.eks.filter(k=>EKS[k]);if(ex.length)g.push(["Makmal Maya",ex.map(k=>["eks:"+k,"Eksperimen: "+EKS[k].t,"Jalankan penyiasatan saintifik langkah demi langkah","🔬"])])}
 g.push(["Latihan",[["match","Padankan","Padankan istilah dengan maksud","⇄"],...(c.order?[["order","Susun","Susun ikut urutan, 3 nyawa","↕"]]:[]),["quiz","Kuiz","10 soalan rawak","?"],["memori","Kad Memori","Terbalikkan kad, cari pasangan","▦"],["arked","Arked Pantas",`Betul atau Palsu dalam ${KID?90:60} saat`,"⚡"]]]);
 g.push(["Cabaran",[["boss","Lawan Bos","Tumpaskan bos untuk buka pulau seterusnya","☠"],["lumba","Lumba Hantu","Lawan rekod masa kamu sendiri","⏱"],["duel","Mod 2 Pemain","Lawan kawan dalam satu telefon","⚔"]]]);
 if((save.wrong[ch]||[]).length)g.push(["Ulang kaji",[["ulang","Ulang Soalan Salah","Soalan yang pernah kamu salah","↺"]]]);
 return g}
function mDone(ch,k){return k==="notes"?!!save.read[ch]:k==="arked"?!!save.arked[ch]:k==="boss"?beaten(ch):!!save.best[ch+"-"+k]}
const ZN={"Belajar":["PERPUSTAKAAN AJAIB","#3d8bff","book"],"Makmal Maya":["MAKMAL RAHSIA","#2ee59d","flask"],"Latihan":["GELANGGANG LATIHAN","#ff9a3d","zap"],"Cabaran":["ARENA BOS","#ff4f6d","sword"],"Ulang kaji":["BILIK ULANG KAJI","#b06bff","redo"]};
const IP={book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M6.5 17A2.5 2.5 0 0 0 4 19.5 2.5 2.5 0 0 0 6.5 22H20v-5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',flask:'<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',cards:'<rect x="3" y="5" width="13" height="16" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',sword:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M10 2h4"/>',duel:'<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4"/><path d="M9.5 17.5 21 6V3h-3L6.5 14.5M11 19l-6-6M8 16l-4 4"/>',redo:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'};
const IK=k=>k==="notes"?"book":k==="label"?"pen":k.startsWith("lab:")||k.startsWith("eks:")?"flask":{match:"link",order:"list",quiz:"help",memori:"cards",arked:"zap",boss:"sword",lumba:"timer",duel:"duel",ulang:"redo"}[k]||"help";
const ICO=(k,s=26,c="#fff")=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IP[k]||IP.help}</svg>`;
const zOpen={},zView={sel:-1,g:null};
function drawPanel(){const c=C[sel];$("hSub").textContent=`${BAB.toUpperCase()} ${sel+1}${beaten(sel)?" · BOS DITUMPASKAN":""}`;$("hTitle").textContent=c.n;$("hEmb").innerHTML=EMB[c.e]||"";document.body.classList.add("arena");
 const G2=missions(sel),trail=[];G2.forEach(([gn,ms])=>ms.forEach(m=>{if(m[0]!=="duel"&&m[0]!=="ulang"&&m[0]!=="lumba")trail.push(m)}));
 const st=trail.map(m=>mDone(sel,m[0])),nx=st.indexOf(false),nd=st.filter(Boolean).length,num={};trail.forEach((m,i)=>num[m[0]]=i+1);
 const stars=k=>{const b=save.best[sel+"-"+k];return b?(b.p>=90?3:b.p>=70?2:1):mDone(sel,k)?3:0},SR=n=>`<span class="azst">${"★".repeat(n)}<i>${"★".repeat(3-n)}</i></span>`;
 const nxM=nx<0?null:trail[nx],gOf=k=>(G2.find(([g,ms])=>ms.some(m=>m[0]===k))||[""])[0];
 const ban=`<div class="azban"><div class="azbi"><div class="azbt"><span class="azk">${BAB.toUpperCase()} ${sel+1} · ${esc((SUBJ.name||"").toUpperCase())}</span><h2>${esc(c.n)}</h2></div><svg class="azemb" viewBox="0 0 200 200" aria-hidden="true">${EMB[c.e]||""}</svg></div>
  <div class="azpr"><span>KEMAJUAN</span><b>${nd}/${trail.length}</b></div><div class="azseg">${trail.map((m,i)=>`<button class="ob azsg${st[i]?" ok":""}${i===nx?" now":""}${m[0]==="boss"?" bos":""}" data-m="${m[0]}" title="${i+1}. ${esc(m[1])}" aria-label="${i+1}. ${esc(m[1])}${st[i]?" (selesai)":""}"></button>`).join("")}</div></div>`;
 let feat="";if(nxM){const [gk,col]=[gOf(nxM[0]),(ZN[gOf(nxM[0])]||ZN.Latihan)[1]],ex=nxM[0].startsWith("eks:");
  feat=`<div class="azlab" style="--zc:${col}"><i></i>MISI UTAMA</div><div class="azfeat" style="--zc:${col}"><div class="azfi"><span class="azshine"></span><div class="azft"><span class="aztag">${esc((ZN[gk]||[gk])[0])}</span><div class="azfn">${esc(nxM[1].replace(/^Eksperimen: /,"").replace(/^Makmal: /,""))}</div><p>${esc(nxM[2])}</p>${ex?`<div class="azsteps">${["Masalah","Hipotesis","Pemboleh ubah","Radas","Prosedur","Eksperimen","Kesimpulan"].map(s=>`<span>${s}</span>`).join("")}</div>`:""}<button class="azgo azbtn" data-m="${nxM[0]}"><span class="azch">›››</span><b>MULA</b><span class="azch r">›››</span></button></div><div class="azfic">${ICO(IK(nxM[0]),96,"rgba(255,255,255,.9)")}</div></div></div>`}
 else feat=`<div class="azfeat azall" style="--zc:#ffd76a"><div class="azfi"><div class="azft"><span class="aztag">PULAU SELESAI</span><div class="azfn">SEMUA MISI SIAP!</div><p>Cuba Mod 2 Pemain, Lumba Hantu, atau teruskan ke pulau seterusnya.</p></div></div></div>`;
 if(zView.sel!==sel){zView.sel=sel;zView.g=null}
 const tile=m=>{const k=m[0],dn=num[k]&&st[num[k]-1],isN=nxM&&nxM[0]===k,b=save.best[sel+"-"+k],w=k==="ulang"?(save.wrong[sel]||[]).length:0,bonus=!num[k];
   return `<button class="azt${dn?" ok":""}${isN?" now":""}${bonus?" bonus":""}" data-m="${k}" title="${esc(m[2])}"><span class="azhx">${num[k]?`<span class="aznum">${num[k]}</span>`:""}${ICO(IK(k),28)}${dn?'<span class="azok">✓</span>':""}${w?`<span class="azw">${w}</span>`:""}</span><b>${esc(m[1].replace(/^Eksperimen: /,"").replace(/^Makmal: /,""))}</b>${dn?SR(stars(k)):isN?'<em>SEKARANG</em>':bonus?'<em class="bn">BONUS</em>':b?`<small>${b.p}%</small>`:""}</button>`};
 const Z=G2.map(([gn,ms],zi)=>{const [zn,col,ic]=ZN[gn]||[gn.toUpperCase(),"#9fd0ff","help"],tm=ms.filter(m=>num[m[0]]),dn=tm.filter(m=>mDone(sel,m[0])).length,sr=tm.reduce((a,m)=>a+(mDone(sel,m[0])?stars(m[0]):0),0);return {gn,ms,zi,zn,col,ic,tm,dn,sr,zd:tm.length&&dn===tm.length,has:nxM&&ms.some(m=>m[0]===nxM[0])}});
 let body;
 const zg=zView.g&&Z.find(z=>z.gn===zView.g);
 if(zg){const {gn,ms,zi,zn,col,ic,tm,dn}=zg,pv=Z[zi-1],nx2=Z[zi+1];let inner;
  if(gn==="Cabaran"){const bd=beaten(sel),left=trail.filter((m,i)=>m[0]!=="boss"&&!st[i]).length;
   inner=`<button class="azboss" data-m="boss"><svg viewBox="0 0 110 110" aria-hidden="true"><path d="M22 34 10 8l26 16M88 34l12-26-26 16" fill="#e9e3ff"/><ellipse cx="55" cy="62" rx="40" ry="36" fill="${c.c[1]}" stroke="#ffb3c0" stroke-width="4"/><circle cx="40" cy="56" r="9" fill="#ffe08a"/><circle cx="70" cy="56" r="9" fill="#ffe08a"/><circle cx="42" cy="58" r="4" fill="#1a0610"/><circle cx="68" cy="58" r="4" fill="#1a0610"/><path d="M38 80l6-6 6 6 6-6 6 6 6-6 6 6" stroke="#fff" stroke-width="3" fill="none"/></svg><span class="azbt2"><small>PERTEMPURAN BOS</small><b>${esc(bossName(sel).toUpperCase())}</b><span class="azhp"><i style="width:${bd?0:100}%"></i></span><span class="azbs">${bd?"Ditumpaskan! Lawan semula untuk bintang penuh":left?`${left} misi lagi disyorkan sebelum bertarung`:"Kamu sudah bersedia. Lawan sekarang!"}</span></span></button><div class="azgrid big">${ms.filter(m=>m[0]!=="boss").map(tile).join("")}</div>`}
  else inner=`<div class="azgrid big">${ms.map(tile).join("")}</div>`;
  body=`<div class="azzp" style="--zc:${col}"><div class="azzpn"><button class="azback" data-zv="">← PULAU</button><span class="azdots">${Z.map(z=>`<i class="${z.gn===gn?"on":""}" style="--zc:${z.col}"></i>`).join("")}</span><span class="azarr"><button data-zv="${pv?esc(pv.gn):""}" ${pv?"":"disabled"} aria-label="Zon sebelum">‹</button><button data-zv="${nx2?esc(nx2.gn):""}" ${nx2?"":"disabled"} aria-label="Zon seterusnya">›</button></span></div>
  <div class="azzph"><span class="azzpi">${ICO(ic,40)}</span><div><small>ZON ${zi+1} · ${esc(gn.toUpperCase())}</small><h3>${zn}</h3><span>${dn}/${tm.length||ms.length} misi siap</span></div></div><div class="azzpb">${inner}</div>${nx2?`<button class="aznext" data-zv="${esc(nx2.gn)}">Zon seterusnya: <b>${nx2.zn}</b> ›</button>`:""}</div>`}
 else{body=`<div class="azlab" style="--zc:#9fd0ff"><i></i>PILIH ZON</div><div class="azzcs">${Z.map(z=>`<button class="azzcd${z.zd?" ok":""}${z.has?" now":""}" data-zv="${esc(z.gn)}" style="--zc:${z.col}"><span class="azzpi">${ICO(z.ic,30)}</span><small>ZON ${z.zi+1}</small><b>${z.zn}</b><span class="azzcm"><span>${z.dn}/${z.tm.length||z.ms.length}</span><span class="azst">★ ${z.sr}</span></span><span class="azzbar"><i style="width:${(z.tm.length?z.dn/z.tm.length:0)*100}%"></i></span>${z.zd?'<span class="azstamp">✓</span>':z.has?'<em>SEKARANG</em>':""}</button>`).join("")}</div>`}
 const guide=zg?"":`<div class="azguide"><b>APA PERLU BUAT?</b><p>Tekan <em>MULA</em> atau pilih satu <em>zon</em>. Ikut <em>nombor</em> 1 hingga ${trail.length}, kemudian lawan <em>bos</em>.</p><button class="azhelp" id="azHelp" aria-label="Panduan pulau">?</button></div>`;
 $("hMs").innerHTML=zg?ban.replace('class="azban"','class="azban mini"')+body:ban+guide+feat+body;
 if($("azHelp"))$("azHelp").addEventListener("click",()=>modal("Panduan pulau",`<div class="howc"><ol class="hows"><li><b>Misi Utama</b> (kad besar bercahaya) ialah misi yang patut kamu buat sekarang. Tekan MULA.</li><li>Atau tekan satu <b>kad zon</b> untuk lihat semua misi dalam zon itu.</li><li><b>Perpustakaan Ajaib</b>: baca nota. <b>Makmal Rahsia</b>: eksperimen dan permainan makmal. <b>Gelanggang Latihan</b>: latih diri. <b>Arena Bos</b>: ujian akhir pulau.</li><li>Nombor pada heksagon ialah <b>urutan</b> misi. Ikut nombor dari mudah ke susah.</li><li>Dalam halaman zon, tekan ‹ › atau leret ke kiri dan kanan untuk tukar zon.</li><li>Dalam setiap misi, tekan butang <b>?</b> di atas untuk lihat cara main.</li></ol></div>`));
 let go=$("azGo");if(!go){go=document.createElement("button");go.id="azGo";go.className="azbtn";document.body.appendChild(go);go.addEventListener("click",()=>{if(go.dataset.m)start(sel,go.dataset.m)})}
 go.hidden=!nxM;if(nxM){go.dataset.m=nxM[0];go.innerHTML=`<span class="azch">›››</span><span class="azgt"><small>SETERUSNYA</small><b>${esc(nxM[1].replace(/^Eksperimen: /,"").replace(/^Makmal: /,""))}</b></span><span class="azmain">MAIN</span>`}}

function drawHome(){refreshTop();drawMap();drawPanel()}
$("map").addEventListener("click",e=>{const b=e.target.closest(".isl");if(!b)return;const i=+b.dataset.i;if(!unlocked(i)){toast(`Tumpaskan bos ${BAB} ${i} dahulu, atau tukar ke Mod Bebas.`);snd("no");return}sel=i;drawMap();drawPanel();if(!save.story[i]){story(i);return}if(innerWidth<700)$("hMs").scrollIntoView({behavior:"smooth",block:"start"})});
(()=>{let x0=null,y0=0;$("hMs").addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});$("hMs").addEventListener("touchend",e=>{if(x0==null||!zView.g)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)<60||Math.abs(dy)>Math.abs(dx))return;const b=document.querySelectorAll(".azarr button")[dx<0?1:0];if(b&&!b.disabled)b.click()},{passive:true})})();
$("hMs").addEventListener("click",e=>{const z=e.target.closest("[data-zv]");if(z){if(z.disabled)return;zView.g=z.dataset.zv||null;snd("click");drawPanel();const t=$("hMs").getBoundingClientRect().top;if(t<0||t>innerHeight*.4)$("hMs").scrollIntoView({behavior:"smooth",block:"start"});return}const b=e.target.closest(".mi,.ob,.azt,.azgo,.azboss");if(b)start(sel,b.dataset.m)});
$("btnMode").addEventListener("click",()=>{save.free=!save.free;putS();toast(save.free?"Mod Bebas: semua pulau dibuka untuk ulang kaji.":"Mod Pengembaraan: tumpaskan bos untuk buka pulau seterusnya.");if(!unlocked(sel))sel=0;drawHome()});
$("biT").addEventListener("click",()=>{save.bi=!save.bi;putS();refreshTop();drawPanel()});

/* ===== modal: kedai, lencana, misi ===== */
function modal(title,html){$("mBody").innerHTML=`<h2>${title}</h2>${html}`;$("modal").hidden=false;$("mClose").focus()}
$("mClose").addEventListener("click",()=>{$("modal").hidden=true;refreshTop()});
$("modal").addEventListener("click",e=>{if(e.target.id==="modal"){$("modal").hidden=true;refreshTop()}});
function shop(){const sec=(title,list,slot)=>`<h3 style="margin:16px 0 8px">${title}</h3><div class="shopgrid">${list.map(([id,nm,price])=>{const own=PF.items.includes(id),on=PF.eq[slot]===id,prev=Object.assign({},PF.eq,{[slot]:id});
  return `<div class="item${on?" on":""}">${AVS(prev)}<b>${nm}</b>${own?`<button class="btn${on?" sec":""}" data-eq="${id}" data-s="${slot}">${on?(slot==="c"?"Dipakai":"Tanggalkan"):"Pakai"}</button>`:`<button class="btn" data-buy="${id}" data-s="${slot}" data-p="${price}" ${PF.coins<price?"disabled":""}>Beli ${price}</button>`}</div>`}).join("")}</div>`;
 modal("Kedai Avatar",`<p class="lead">Syiling kamu: <b style="color:var(--gold)">${PF.coins}</b>. Dapat syiling dengan menjawab betul, menumpaskan bos, menyiapkan misi harian dan lencana.</p>${sec("Warna",PAL.map(p=>[p[0],p[1],p[2]]),"c")}${sec("Topi dan aksesori",HATS,"h")}${sec("Haiwan peliharaan",PETS,"p")}`);
 $("mBody").onclick=e=>{const b=e.target.closest("button");if(!b)return;const s=b.dataset.s;
  if(b.dataset.buy){const p=+b.dataset.p;if(PF.coins<p)return;PF.coins-=p;PF.items.push(b.dataset.buy);PF.eq[s]=b.dataset.buy;putP();snd("win");shop()}
  else if(b.dataset.eq){PF.eq[s]=PF.eq[s]===b.dataset.eq&&s!=="c"?"":b.dataset.eq;putP();shop()}}}
$("btnShop").addEventListener("click",shop);$("btnAv").addEventListener("click",shop);$("btnCoins").addEventListener("click",shop);
$("btnBadges").addEventListener("click",()=>{checkBadges();modal("Lencana",`<p class="lead">${Object.keys(PF.badges).length} daripada ${BADGES.length} lencana. Setiap lencana baharu memberi 25 syiling.</p><div class="badges">${BADGES.map(([k,n,d])=>`<div class="badge${PF.badges[k]?"":" off"}">${BADGE_SVG(!!PF.badges[k])}<b>${n}</b><span class="small">${d}</span></div>`).join("")}</div>`)});
function dailyModal(){const d=daily(),all=d.m.every(k=>d.claimed.includes(k));
 modal("Misi Harian",`<p class="lead">Misi baharu setiap hari. Setiap misi: 15 syiling. Siapkan ketiga-tiganya untuk bonus 30 syiling. Streak kamu: <b style="color:var(--gold)">${streak()} hari</b>.</p>${d.m.map(k=>{const [need,txt]=DDEF[k],have=Math.min(need,d.c[k]||0),done=have>=need,cl=d.claimed.includes(k);
  return `<div class="dm"><span class="tx">${txt}<br><span class="small">${have}/${need}</span></span><span class="bar"><i style="width:${have/need*100}%"></i></span>${cl?`<b style="color:var(--good)">Dituntut</b>`:`<button class="btn" data-cl="${k}" ${done?"":"disabled"}>Tuntut</button>`}</div>`}).join("")}${all?`<p class="kod">Semua misi hari ini selesai. Datang lagi esok!</p>`:""}`);
 $("mBody").onclick=e=>{const b=e.target.closest("[data-cl]");if(!b)return;d.claimed.push(b.dataset.cl);PF.coins+=15;snd("ok");if(d.m.every(k=>d.claimed.includes(k))){PF.coins+=30;PF.st.dailyAll++;toast("Semua misi harian selesai! Bonus +30 syiling");snd("win")}putP();checkBadges();dailyModal()}}
$("btnDaily").addEventListener("click",dailyModal);$("btnStreak").addEventListener("click",dailyModal);

/* ===== permainan ===== */
let G=null;
function show(id){["home","game","done"].forEach(x=>$(x).hidden=x!==id);document.body.dataset.scr=id;setTheme(id==="game"?(G&&G.m==="boss"?"bos":"main"):"peta");try{window.scrollTo({top:0})}catch(e){}}
const MNAME=m=>m.startsWith("eks:")?"Makmal Maya":m.startsWith("lab:")?(GAMES[m.slice(4)]||{}).t:{notes:"Kad Ilmu",label:"Label Rajah",match:"Padankan",order:"Susun",quiz:"Kuiz",memori:"Kad Memori",arked:"Arked Pantas",boss:"Lawan Bos",duel:"Mod 2 Pemain",ulang:"Ulang Soalan Salah",lumba:"Lumba Hantu",kilat:"Cabaran Kilat Harian"}[m];
const HOWK=m=>m.startsWith("eks:")?"eks":m.startsWith("lab:")?"lab":m;
const HOW={notes:["Kad Ilmu","Baca nota dahulu sebelum bermain.",["Baca setiap kad nota dan lihat rajah atau animasi.","Tekan » untuk kad seterusnya dan « untuk kembali.","Tekan Dengar jika mahu nota dibacakan.","Habiskan semua kad untuk siapkan misi ini."]],
 label:["Label Rajah","Namakan bahagian rajah.",["Lihat rajah dan huruf P, Q, R pada rajah.","Seret nama ke huruf yang betul, atau tekan nama kemudian tekan huruf.","Tekan SEMAK apabila semua huruf sudah diisi."]],
 match:["Padankan","Cari pasangan istilah dan maksud.",["Tekan satu istilah di sebelah kiri.","Kemudian tekan maksudnya di sebelah kanan.","Pasangan yang betul akan bertukar hijau. Siapkan semua pasangan."]],
 order:["Susun","Susun ikut urutan yang betul.",["Baca tajuk: apa yang perlu disusun.","Tekan item mengikut urutan, bermula dengan yang pertama.","Salah tekan akan hilang satu nyawa. Kamu ada 3 nyawa."]],
 quiz:["Kuiz","Jawab soalan untuk uji kefahaman.",["Baca soalan dan pilih satu jawapan.","Baca penerangan selepas menjawab supaya lebih faham.","Markah tinggi memberi lebih banyak bintang."]],
 memori:["Kad Memori","Latih ingatan kamu.",["Tekan dua kad untuk membukanya.","Jika istilah dan maksudnya sepadan, kad kekal terbuka.","Cari semua pasangan dengan langkah paling sedikit."]],
 arked:["Arked Pantas","Betul atau Palsu, dengan masa.",["Satu istilah dan satu maksud muncul di skrin.","Tekan BETUL jika maksud itu tepat, PALSU jika tidak.","Jawab sebanyak mungkin sebelum masa tamat. Salah jawab menolak 3 saat."]],
 boss:["Lawan Bos","Tumpaskan bos untuk buka pulau seterusnya.",["Jawab soalan untuk menyerang bos.","Jawapan betul mengurangkan nyawa bos. Jawapan salah mengurangkan nyawa kamu.","Lebih baik siapkan misi lain dahulu supaya kamu lebih bersedia.","Menang untuk dapat peti harta dan kad koleksi."]],
 lumba:["Lumba Hantu","Lawan rekod masa kamu sendiri.",["Jawab 10 soalan sepantas mungkin.","Hantu ialah rekod terbaik kamu sebelum ini.","Kalahkan hantu untuk mencipta rekod baharu."]],
 duel:["Mod 2 Pemain","Bertanding dengan kawan atau adik-beradik.",["Dua pemain berkongsi satu peranti.","Setiap pemain menjawab 5 soalan secara bergilir.","Siapa paling banyak betul, dia menang."]],
 ulang:["Ulang Kaji","Ulang soalan yang pernah salah.",["Soalan yang kamu pernah salah akan muncul semula.","Jawab betul untuk membuangnya daripada senarai."]],
 kilat:["Kilat Harian","Satu soalan istimewa setiap hari.",["Jawab soalan hari ini.","Jawab setiap hari untuk menambah api kilat (rentak harian)."]],
 lab:["Permainan Makmal","Permainan interaktif tentang topik ini.",["Baca arahan di bahagian atas skrin permainan.","Tekan, seret atau pilih mengikut arahan.","Siapkan semua pusingan untuk dapat bintang."]],
 eks:["Makmal Maya","Jadi saintis dan jalankan eksperimen sendiri.",["Baca cerita: kenapa eksperimen ini perlu dibuat?","Ikut 7 langkah: Masalah, Hipotesis, Pemboleh ubah, Radas, Prosedur, Eksperimen, Kesimpulan.","Pada langkah Eksperimen: pilih nilai, tekan MULA, baca alat pengukur dan taip bacaan dalam jadual.","Jawapan salah? Baca petunjuk dan cuba lagi."]]};
function howHtml(m,btn){const k=HOWK(m),h=HOW[k]||HOW.lab,g=k==="lab"&&GAMES[m.slice(4)];const steps=h[2].slice();if(g&&g.d)steps.unshift(g.d+".");
 return `<div class="howc"><div class="howh"><span class="howi">${typeof ICO==="function"?ICO(IK(m),34):""}</span><div><small>CARA MAIN</small><h2>${esc(k==="lab"&&g?g.t:h[0])}</h2><p>${esc(h[1])}</p></div></div><ol class="hows">${steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>${btn?`<div class="howa"><button class="btn" id="howGo">FAHAM, MULA!</button><button class="btn sec" id="howSay">🔊 Dengar</button></div>`:""}</div>`}
function howSpeak(m,b){const k=HOWK(m),h=HOW[k]||HOW.lab;if(window.sayMs)sayMs(h[0]+". "+h[1]+" "+h[2].join(" "),b)}
function start(ch,m){clearInterval(G&&G.tm);sel=ch;G={ch,m,xp:0,ok:0,n:0,hearts:null,tm:null};show("game");$("gName").textContent=`${BAB} ${ch+1} · ${MNAME(m)}`;hud();$("gProg").style.width="0";
 save.how=save.how||{};const hk=HOWK(m);if(!$("gHow")){const q=document.createElement("button");q.id="gHow";q.className="btn sec";q.textContent="?";q.setAttribute("aria-label","Cara main");q.style.cssText="padding:6px 14px;min-height:44px;font-size:18px;margin-left:6px";$("gName").after(q);q.addEventListener("click",()=>{if(G)modal("Cara main",howHtml(G.m,false))})}
 const go=()=>{if(m.startsWith("eks:"))return window.MAKMAL?MAKMAL.run(m.slice(4),{A,$,prog,snd,done:gameEnd,G}):A("<p>Makmal tidak dimuatkan.</p>");
 if(m.startsWith("lab:"))return runGame(m.slice(4));({notes,label,match,order,quiz,memori,arked,boss,duel,ulang,lumba,kilat})[m]()};
 if(!save.how[hk]&&m!=="kilat"){A(howHtml(m,true));$("howSay").addEventListener("click",e=>howSpeak(m,e.currentTarget));$("howGo").addEventListener("click",()=>{save.how[hk]=1;putS();go()});return}
 go()}
function hud(){$("gXp").textContent=`+${G.xp} XP`;$("gHearts").textContent=G.hearts==null?"":"♥".repeat(Math.max(0,G.hearts))+"♡".repeat(Math.max(0,(G.maxH||3)-G.hearts))}
const prog=p=>{$("gProg").style.width=p+"%"};
const A=h=>{if(window.stopSay)stopSay();$("arena").innerHTML=h};
function pop(t){const f=document.createElement("div");f.className="xpf";f.textContent=t;document.body.appendChild(f);setTimeout(()=>f.remove(),900)}
function award(ok){G.n++;snd(ok);if(ok){G.ok++;G.xp+=10;PF.coins++;PF.st.correct++;PF.st.run++;PF.st.bestRun=Math.max(PF.st.bestRun,PF.st.run);markDay();bump("betul");pop("+10 XP");coinFly();kikiReact(true)}else{PF.st.run=0;kikiReact(false)}putP();hud()}
$("quit").addEventListener("click",()=>{clearInterval(G&&G.tm);save.xp+=G?G.xp:0;putS();show("home");drawHome()});
function endScreen({cup,title,msg,stats,again}){clearInterval(G.tm);const lv0=Math.floor(save.xp/150)+1;save.xp+=G.xp;G.xp=0;putS();putP();checkBadges();show("done");
 $("dCup").innerHTML=cup;$("dTitle").textContent=title;$("dMsg").textContent=msg;$("dStats").innerHTML=stats.map(([v,l])=>`<div><b>${esc(v)}</b>${esc(l)}</div>`).join("");$("dAgain").textContent=again||"MAIN SEMULA";$("dAgain").focus();if(cup.includes(TC.gold[0]))confetti(70);const lv1=Math.floor(save.xp/150)+1;if(lv1>lv0)setTimeout(()=>levelUp(lv1),700)}
function record(p){const k=G.ch+"-"+G.m,t=trophyOf(p),b=save.best[k];if(!b||p>b.p){if(t==="gold"&&(!b||b.t!=="gold"))PF.st.gold++;save.best[k]={p,t}}return t}
function finish(){const p=G.n?Math.round(G.ok/G.n*100):0,t=G.m==="ulang"?trophyOf(p):record(p),left=(save.wrong[G.ch]||[]).length,xp=G.xp;
 endScreen({cup:CUP(TC[t][0]),title:G.m==="ulang"?"Sesi ulang kaji selesai!":`Misi selesai! Trofi ${TC[t][1]}`,msg:(p>=90?"Hebat! Kamu sudah kuasai misi ini.":p>=70?"Bagus! Main lagi untuk trofi emas (90% ke atas).":"Tak apa, ini latihan. Baca semula Kad Ilmu bab ini, kemudian cuba lagi.")+(left?` Ada ${left} soalan dalam senarai Ulang Soalan Salah.`:""),stats:[[p+"%","Ketepatan"],["+"+xp,"XP"]]})}
$("dAgain").addEventListener("click",()=>start(G.ch,G.m==="ulang"&&!(save.wrong[G.ch]||[]).length?"quiz":G.m));
$("dHome").addEventListener("click",()=>{show("home");drawHome()});

const fig=f=>f&&window.FIG&&window.FIG[f[0]]?`<div class="figbox">${window.FIG[f[0]](f[1]||[])}</div>`:"";
const tbl=t=>t?`<div class="scroll"><table class="dt"><tr>${t[0].map(h=>`<th>${tx(h)}</th>`).join("")}</tr>${t.slice(1).map(r=>`<tr>${r.map(d=>`<td>${tx(d)}</td>`).join("")}</tr>`).join("")}</table></div>`:"";

function notes(){const c=C[G.ch];let i=0;
 const draw=()=>{prog((i+1)/c.notes.length*100);const [t,pts,f]=c.notes[i],an=window.ANOTE&&window.ANIM&&window.ANIM[window.ANOTE[t]]?window.ANOTE[t]:null;
  A(`${i===0&&c.kod?`<p class="kod">Kod rahsia: ${c.kod}</p>`:""}<div class="note"><div class="n">KAD ${i+1} DARIPADA ${c.notes.length}</div><h3>${tx(t)}</h3>${an?'<div class="animhost" id="anh"></div>':fig(f)}<ul>${pts.map(p=>`<li>${tx(p)}</li>`).join("")}</ul>${KID?`<div class="spkrow" data-say="${esc(plain(tx(t)+". "+pts.map(tx).join(". ")))}">${SPK}</div>`:""}</div>
  <div class="nav"><button class="btn sec" id="pv" ${i===0?"disabled":""}>← SEBELUM</button><button class="btn" id="nx">${i===c.notes.length-1?"SAYA DAH FAHAM":"SETERUSNYA →"}</button></div>`);
  if(an)window.animMount($("anh"),an);
  $("pv").addEventListener("click",()=>{if(i>0){i--;draw()}});
  $("nx").addEventListener("click",()=>{if(i<c.notes.length-1){i++;draw();return}if(!save.read[G.ch]){save.read[G.ch]=1;G.xp+=20}bump("kad");markDay();
   endScreen({cup:CUP("#7cc4ff"),title:"Kad Ilmu selesai!",msg:"Sekarang cuba Label Rajah, makmal atau Kuiz untuk bab ini.",stats:[[c.notes.length,"Kad dibaca"],["+"+G.xp,"XP"]],again:"BACA SEMULA"})});
  $("nx").focus({preventScroll:true})};
 draw()}
function match(){const P=C[G.ch].match,L=shuf(P.map((p,i)=>i)),R=shuf(P.map((p,i)=>i));let pick=null,done=0;
 A(`<h2>Padankan istilah dengan maksudnya</h2><p class="lead">Tekan istilah di kiri, kemudian tekan maksudnya di kanan.</p><div class="mgrid"><div class="mcol" id="ml">${L.map(i=>`<button class="ch" data-i="${i}">${tx(P[i][0])}</button>`).join("")}</div><div class="mcol" id="mr">${R.map(i=>`<button class="ch" data-i="${i}">${tx(P[i][1])}</button>`).join("")}</div></div>`);
 $("ml").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;$("ml").querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"));b.classList.add("sel");pick=b});
 $("mr").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b||b.disabled)return;if(!pick){$("ml").classList.add("shake");setTimeout(()=>$("ml").classList.remove("shake"),400);return}
  const ok=pick.dataset.i===b.dataset.i;award(ok);
  if(ok){[pick,b].forEach(x=>{x.classList.remove("sel");x.classList.add("ok");x.disabled=true});pick=null;done++;prog(done/P.length*100);if(done===P.length)setTimeout(finish,600)}
  else{b.classList.add("no","shake");setTimeout(()=>b.classList.remove("no","shake"),450)}})}
function order(){const [title,items]=C[G.ch].order;G.hearts=3;G.maxH=3;hud();let need=0;const pool=shuf(items.map((s,i)=>i));
 const draw=()=>{prog(need/items.length*100);
  A(`<h2>${tx(title)}</h2><p class="lead">Tekan satu demi satu ikut urutan yang betul.${C[G.ch].kod?` Petunjuk: ${C[G.ch].kod}`:""}</p>
  <div class="slots">${items.map((s,i)=>`<div class="slot ${i<need?"f":""}"><i>${i+1}</i>${i<need?tx(s):""}</div>`).join("")}</div>
  <div class="pool" id="pl">${pool.filter(i=>i>=need).map(i=>`<button class="ch" data-i="${i}">${tx(items[i])}</button>`).join("")}</div>`);
  $("pl").addEventListener("click",e=>{const b=e.target.closest(".ch");if(!b)return;const i=+b.dataset.i;
   if(i===need){award(true);need++;if(need===items.length)setTimeout(finish,500);else draw()}
   else{award(false);G.hearts--;hud();b.classList.add("no","shake");setTimeout(()=>b.classList.remove("no","shake"),400);
    if(G.hearts<=0){A(`<h2>Nyawa habis!</h2><p class="lead">Yang seterusnya sepatutnya: <b>${tx(items[need])}</b>.</p><div class="nav"><button class="btn" id="rt">CUBA LAGI</button><button class="btn sec" id="hm">BACA KAD ILMU</button></div>`);$("rt").addEventListener("click",()=>start(G.ch,"order"));$("hm").addEventListener("click",()=>start(G.ch,"notes"))}}})};
 draw()}

/* soalan: aneka pilihan, Betul/Palsu, isian */
const norm=v=>String(v).toLowerCase().replace(/[−–]/g,"-").replace(/,/g,".").replace(/[^0-9.\-\/]/g,"");
const same=(u,a)=>{const x=norm(u),y=norm(a);if(!x)return false;if(x===y)return true;const f=t=>t.includes("/")?t.split("/").reduce((p,q)=>p/q):parseFloat(t);const n1=f(x),n2=f(y);return isFinite(n1)&&isFinite(n2)&&Math.abs(n1-n2)<1e-9};
function markWrong(qi,ok){const w=new Set(save.wrong[G.ch]||[]);if(ok){if(G.m==="ulang")w.delete(qi)}else w.add(qi);save.wrong[G.ch]=[...w];putS()}
function mcq({top,item,qi,next,timed,onResult,noRecord}){
 const [tp,q,opts,expl,ex]=item,x=ex||{},sec=((x.fig||x.tbl)?45:(Array.isArray(opts)?25:40))*(KID?2:1);
 const isian=!Array.isArray(opts),bp=!isian&&opts.length===2,right=isian?opts.a[0]:opts[0];
 const o=isian?[]:bp?["Betul","Palsu"]:shuf(opts);
 const head=`${top||""}${timed?'<div class="timer"><i id="tbar"></i></div>':""}<div style="margin-bottom:8px">${KID?(tp>=4?'<span class="tag k">Cabar minda</span>':""):`<span class="tag tp">TP${tp}</span>`+(tp>=4?'<span class="tag k">KBAT</span>':"")}${bp?'<span class="tag tp">Betul / Palsu</span>':isian?'<span class="tag tp">Jawapan isian</span>':""}</div>${fig(x.fig)}${tbl(x.tbl)}<h2>${tx(q)}</h2>`;
 const body=isian?`<form class="isi" id="isf"><input id="isv" inputmode="decimal" autocomplete="off" placeholder="Jawapan" aria-label="Jawapan">${opts.u?`<span class="u">${esc(opts.u)}</span>`:""}<button class="btn" id="isb">SEMAK</button></form><p class="lead" style="margin:8px 0 0;font-size:14px">${KID?"Tulis nombor sahaja. Pecahan guna /, contoh 1/2.":"Tulis nombor sahaja. Nombor negatif guna tanda -, pecahan guna /, contoh 3/4."}</p>`:`<div class="opts" id="op">${o.map((v,i)=>`<button class="ch" data-i="${i}"><b style="margin-right:8px">${"ABCD"[i]}</b>${tx(v)}</button>`).join("")}</div>`;
 A(head+body+'<div id="fbx"></div>');
 if(KID){const sp=document.createElement("div");sp.className="spkrow";sp.innerHTML=SPK;sp.dataset.say=plain(tx(q))+(isian?"":bp?". Betul atau palsu?":". "+o.map((v,i)=>"ABCD"[i]+", "+plain(tx(v))).join(". "));const h2=$("arena").querySelector("h2");h2.after(sp)}
 let done=false;
 const resolve=(pick,btn)=>{if(done)return;done=true;clearInterval(G.tm);
  const ok=pick!=null&&(isian?opts.a.some(a=>same(pick,a)):pick===right);
  if(!noRecord){award(ok);markWrong(qi,ok)}else snd(ok);
  if(isian){$("isv").disabled=true;$("isb").disabled=true;$("isv").classList.add(ok?"ok":"no")}
  else{[...$("op").children].forEach(b=>{b.disabled=true;if(o[+b.dataset.i]===right)b.classList.add("ok")});if(btn&&!ok)btn.classList.add("no","shake")}
  if(onResult)onResult(ok);
  $("fbx").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"Tepat!":pick==null?"Masa tamat!":"Belum tepat."}</b><div>${ok?"":`Jawapan: <b>${tx(right)}${isian&&opts.u?" "+esc(opts.u):""}</b>. `}${tx(expl||"")}</div><div class="r"><button class="btn" id="nx">TERUSKAN</button></div></div>`;
  $("nx").focus({preventScroll:true});$("nx").addEventListener("click",next)};
 if(isian){$("isf").addEventListener("submit",e=>{e.preventDefault();const v=$("isv").value;if(!norm(v)){$("isv").focus();return}resolve(v,null)});$("isv").focus({preventScroll:true})}
 else $("op").addEventListener("click",e=>{const b=e.target.closest(".ch");if(b)resolve(o[+b.dataset.i],b)});
 if(timed){let t=sec;const bar=$("tbar");G.tm=setInterval(()=>{t-=.1;if(bar)bar.style.width=Math.max(0,t/sec*100)+"%";if(t<=0)resolve(null,null)},100)}}
function runSet(idx,timed,label){let k=0;const bank=C[G.ch].q;
 const nx=()=>{if(k===idx.length)return finish();prog(k/idx.length*100);const qi=idx[k];k++;mcq({top:`<div class="lead">${label} ${k} daripada ${idx.length}</div>`,item:bank[qi],qi,next:nx,timed})};nx()}
function quiz(){runSet(shuf(C[G.ch].q.map((x,i)=>i)).slice(0,10),false,"Soalan")}
function ulang(){const w=shuf(save.wrong[G.ch]||[]).filter(i=>C[G.ch].q[i]).slice(0,10);if(!w.length){start(G.ch,"quiz");return}bump("ulang");runSet(w,false,"Ulang soalan")}

/* ===== bos ===== */
const BN=["Golem","Kraken","Hidra","Naga","Titan","Sfinks","Grifon","Kimera","Wyvern","Minotaur","Leviatan","Ifrit","Basilisk"];
const bossName=i=>"Raksasa "+BN[i%BN.length]+" "+C[i].s;
const bossSVG=(c,i,angry)=>{i=i||0;const k1=c.c[0],k2=c.c[1],ey=i%3+1,hn=Math.floor(i/3)%3,E=angry?"#ff3355":"#0c1730";
 const horns=[`<path d="M30 40L14 8l28 22M90 40l16-32-28 22" fill="#ffd84a" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`,`<path d="M36 34c-20-6-26-22-20-30 6 10 16 14 26 18M84 34c20-6 26-22 20-30-6 10-16 14-26 18" fill="#e9e3ff" stroke="#fff" stroke-width="3"/>`,`<circle cx="60" cy="14" r="8" fill="#ffd84a" stroke="#fff" stroke-width="3"/><path d="M60 22v10" stroke="#fff" stroke-width="4"/>`][hn];
 const eyes=ey===1?`<circle cx="60" cy="58" r="17" fill="#fff"/><circle cx="60" cy="60" r="8" fill="${E}"/>`:ey===2?`<circle cx="44" cy="58" r="11" fill="#fff"/><circle cx="76" cy="58" r="11" fill="#fff"/><circle cx="46" cy="60" r="5" fill="${E}"/><circle cx="74" cy="60" r="5" fill="${E}"/>`:`<circle cx="40" cy="60" r="9" fill="#fff"/><circle cx="60" cy="52" r="10" fill="#fff"/><circle cx="80" cy="60" r="9" fill="#fff"/><circle cx="41" cy="62" r="4" fill="${E}"/><circle cx="60" cy="54" r="5" fill="${E}"/><circle cx="79" cy="62" r="4" fill="${E}"/>`;
 return `<svg viewBox="0 0 120 120" class="bossv${angry?" angry":""}" id="bossv" aria-hidden="true"><ellipse cx="60" cy="112" rx="40" ry="6" fill="rgba(0,0,0,.35)"/>${horns}<path d="M10 74l-8 10 12-2M110 74l8 10-12-2" stroke="${k1}" stroke-width="6" stroke-linecap="round"/><path d="M14 104c-8-44 10-70 46-70s54 26 46 70c-10 4-20-6-30 0-10-6-22 6-32 0-10 6-20-4-30 0z" fill="url(#bg${i})" stroke="#fff" stroke-width="4"/><defs><radialGradient id="bg${i}" cx=".4" cy=".3"><stop offset="0" stop-color="${k1}"/><stop offset="1" stop-color="${k2}"/></radialGradient></defs><path d="M26 62l-4-10M94 62l4-10" stroke="rgba(255,255,255,.35)" stroke-width="4" stroke-linecap="round"/>${eyes}<path d="M${angry?"36 46l18 7M84 46l-18 7":"38 44l14 4M82 44l-14 4"}" stroke="#0c1730" stroke-width="5" stroke-linecap="round"/><path d="M38 82h44l-6 10-6-7-5 7-5-7-5 7-5-7-6 7z" fill="#fff" stroke="#0c1730" stroke-width="2" stroke-linejoin="round"/></svg>`};
function boss(){const c=C[G.ch],b=c.q,hi=shuf(b.map((x,i)=>i).filter(i=>b[i][0]>=4)),lo=shuf(b.map((x,i)=>i).filter(i=>b[i][0]<4));
 G.queue=hi.concat(lo);G.hp=6;G.max=6;G.hearts=KID?4:3;G.maxH=G.hearts;G.wr=0;hud();bump("bos");bossIntro()}
function bossQ(){const c=C[G.ch];if(G.hp<=0)return bossEnd(true);if(G.hearts<=0||!G.queue.length)return bossEnd(false);
 prog((G.max-G.hp)/G.max*100);const qi=G.queue.shift(),name=bossName(G.ch);
 mcq({top:`<div class="arenaB" id="arB">${bossSVG(c,G.ch,G.hp<=2)}<div><div class="bname" id="bname">${esc(name)}</div><div class="hpbar"><i id="hp" style="width:${G.hp/G.max*100}%"></i></div><div class="small" style="margin-top:4px">HP bos <span id="hpT">${G.hp}</span>/${G.max} · Jawapan betul menyerang bos. Jawapan salah, bos menyerang kamu.</div></div></div>`,item:c.q[qi],qi,timed:true,next:bossQ,
  onResult:ok=>{const v=$("bossv"),ar=$("arB");if(ok){G.hp--;G.wr=0;v.classList.add("hit");snd("hit");dmg(ar,"-1")}else{G.hearts--;G.wr++;hud();v.classList.add("atk");ar.classList.add("flash");if(G.wr>=2&&G.hp<G.max&&G.hp>0){G.hp++;G.wr=0;setTimeout(()=>{snd("heal");ar.classList.add("quake");dmg(ar,"+1 HP","heal");$("bname").insertAdjacentHTML("afterend",`<div class="special">SERANGAN KHAS! Bos pulih 1 HP</div>`)},350)}}$("hp").style.width=Math.max(0,G.hp/G.max*100)+"%";$("hpT").textContent=G.hp;if(G.hp<=2)v.classList.add("angry")}})}
function bossEnd(win){const p=G.n?Math.round(G.ok/G.n*100):0,c=C[G.ch];
 if(win){const first=!beaten(G.ch);save.beat[G.ch]=true;PF.st.bosses++;PF.coins+=20;const t=record(p);snd("win");const rar=G.hearts>=G.maxH?"legenda":G.hearts>=Math.ceil(G.maxH/2)?"jarang":"biasa",RK={biasa:1,jarang:2,legenda:3},old=save.cards[G.ch],up=!old||RK[rar]>RK[old];if(up)save.cards[G.ch]=rar;putS();const chH=G.ch;setTimeout(()=>chest(chH,up?rar:null,first),900);
  endScreen({cup:CUP(TC[t][0]),title:"Bos ditumpaskan!",msg:(first&&G.ch<C.length-1&&!save.free?`Pulau ${BAB} ${G.ch+2} kini dibuka. `:"")+`Trofi ${TC[t][1]}. +20 syiling.`,stats:[[p+"%","Ketepatan"],["+"+G.xp,"XP"],[G.hearts+"/"+G.maxH,"Nyawa tinggal"]]})}
 else endScreen({cup:bossSVG(c,G.ch).replace('class="bossv"','class="cup"'),title:"Bos menang kali ini",msg:"Jangan putus asa. Baca Kad Ilmu dan main Kuiz bab ini, kemudian cabar bos sekali lagi.",stats:[[p+"%","Ketepatan"],["+"+G.xp,"XP"]],again:"CABAR LAGI"})}

/* ===== label rajah ===== */
function label(){const L=C[G.ch].label;let i=0,ok=0,tot=0;
 const one=()=>{if(i>=L.length)return gameEnd(ok,tot);prog(i/L.length*100);const [f,names]=L[i],letters=names.map((n,k)=>"PQRSTU"[k]),placed={};let selc=null;
  A(`<h2>Label rajah ${i+1} daripada ${L.length}</h2><p class="lead">Seret setiap nama ke huruf yang betul. Boleh juga tekan nama, kemudian tekan huruf.</p><div class="labfig">${window.FIG[f](letters)}</div>
  <div class="lblslots" id="ls">${letters.map(l=>`<button class="lslot" data-l="${l}"><b>${l}</b><span></span></button>`).join("")}</div><p class="small" style="margin:10px 0 6px">Nama:</p><div class="pool" id="lp">${shuf(names).map(n=>`<button class="ch" data-n="${esc(n)}">${tx(n)}</button>`).join("")}</div>
  <div class="nav"><span></span><button class="btn" id="lc" disabled>SEMAK</button></div><div id="fbx"></div>`);
  const refresh=()=>{$("ls").querySelectorAll(".lslot").forEach(s=>{const n=placed[s.dataset.l];s.querySelector("span").innerHTML=n?tx(n):""});const used=new Set(Object.values(placed));$("lp").querySelectorAll(".ch").forEach(b=>b.hidden=used.has(b.dataset.n));$("lc").disabled=Object.keys(placed).length<letters.length};
  const put=(l,n)=>{for(const k in placed)if(placed[k]===n)delete placed[k];placed[l]=n;selc=null;$("lp").querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"));refresh()};
  $("ls").addEventListener("click",e=>{const s=e.target.closest(".lslot");if(!s||$("lc").dataset.done)return;if(selc)put(s.dataset.l,selc);else if(placed[s.dataset.l]){delete placed[s.dataset.l];refresh()}});
  let drag=null;
  $("lp").addEventListener("pointerdown",e=>{const b=e.target.closest(".ch");if(!b)return;drag={b,x:e.clientX,y:e.clientY,g:null}});
  window.onpointermove=e=>{if(!drag)return;if(!drag.g&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){drag.g=drag.b.cloneNode(true);drag.g.classList.add("drag");document.body.appendChild(drag.g)}if(drag.g){drag.g.style.left=e.clientX-30+"px";drag.g.style.top=e.clientY-24+"px";$("ls").querySelectorAll(".lslot").forEach(s=>s.classList.remove("hot"));const t=document.elementFromPoint(e.clientX,e.clientY);const s=t&&t.closest&&t.closest(".lslot");if(s)s.classList.add("hot")}};
  window.onpointerup=e=>{if(!drag)return;const d=drag;drag=null;$("ls").querySelectorAll(".lslot").forEach(s=>s.classList.remove("hot"));
   if(d.g){d.g.remove();const t=document.elementFromPoint(e.clientX,e.clientY),s=t&&t.closest&&t.closest(".lslot");if(s)put(s.dataset.l,d.b.dataset.n)}
   else{selc=d.b.dataset.n;$("lp").querySelectorAll(".sel").forEach(x=>x.classList.remove("sel"));d.b.classList.add("sel")}};
  $("lc").addEventListener("click",()=>{if($("lc").dataset.done){i++;window.onpointermove=window.onpointerup=null;return one()}let k=0;
   letters.forEach((l,j)=>{const good=placed[l]===names[j];if(good)k++;award(good);$("ls").querySelector(`[data-l="${l}"]`).classList.add(good?"ok":"no")});ok+=k;tot+=letters.length;
   $("fbx").innerHTML=`<div class="fb ${k===letters.length?"ok":"no"}"><b>${k} daripada ${letters.length} betul.</b><div>${letters.map((l,j)=>`${l} = ${tx(names[j])}`).join(" · ")}</div></div>`;$("lc").dataset.done=1;$("lc").textContent=i===L.length-1?"SELESAI":"RAJAH SETERUSNYA"})};
 one()}
function gameEnd(ok,tot){const p=tot?Math.round(ok/tot*100):0,t=record(p);PF.st.games++;PF.coins+=5;bump("game");
 endScreen({cup:CUP(TC[t][0]),title:`Selesai! Trofi ${TC[t][1]}`,msg:p>=90?"Cemerlang! Kamu faham konsep ini.":"Cuba sekali lagi untuk trofi emas. Baca Kad Ilmu jika perlu.",stats:[[ok+"/"+tot,"Betul"],["+"+G.xp,"XP"],["+5","Syiling"]]})}
function runGame(k){const g=GAMES[k];if(!g){A("<p>Permainan tidak dijumpai.</p>");return}
 g.run({A,$,esc,tx,shuf,rnd,prog,snd,award,done:gameEnd,fig:window.FIG,G})}

/* ===== kad memori ===== */
function memori(){const P=C[G.ch].match,cards=shuf(P.flatMap((p,i)=>[{i,s:p[0]},{i,s:p[1]}]));let open=[],got=0,moves=0,lock=false;
 A(`<h2>Kad Memori</h2><p class="lead">Terbalikkan dua kad. Cari istilah dan maksud yang sepadan. Langkah: <b id="mv">0</b></p><div class="cards" id="cd">${cards.map((c,k)=>`<button class="mc" data-k="${k}" aria-label="Kad ${k+1}">?</button>`).join("")}</div>`);
 $("cd").addEventListener("click",e=>{const b=e.target.closest(".mc");if(!b||lock)return;const k=+b.dataset.k;if(b.classList.contains("up")||b.classList.contains("ok"))return;
  b.classList.add("up");b.innerHTML=tx(cards[k].s);open.push(b);
  if(open.length===2){moves++;$("mv").textContent=moves;const [a,c]=open;
   if(cards[+a.dataset.k].i===cards[+c.dataset.k].i){a.classList.add("ok");c.classList.add("ok");open=[];got++;snd("ok");prog(got/P.length*100);
    if(got===P.length){const t=moves<=9?"gold":moves<=13?"silver":"bronze",k2=G.ch+"-memori",b2=save.best[k2],p=Math.max(0,Math.round(100-(moves-P.length)*6));if(!b2||p>b2.p){if(t==="gold"&&(!b2||b2.t!=="gold"))PF.st.gold++;save.best[k2]={p,t}}
     G.xp+=40;PF.coins+=5;bump("memori");markDay();setTimeout(()=>endScreen({cup:CUP(TC[t][0]),title:`Semua pasangan dijumpai! Trofi ${TC[t][1]}`,msg:"Emas jika 9 langkah atau kurang.",stats:[[moves,"Langkah"],["+40","XP"],["+5","Syiling"]]}),500)}}
   else{lock=true;snd("no");setTimeout(()=>{open.forEach(x=>{x.classList.remove("up");x.textContent="?"});open=[];lock=false},900)}}})}

/* ===== arked pantas ===== */
function arked(){const P=C[G.ch].match,ALL=C.flatMap(c=>c.match);const TT=KID?90:60;let score=0,t=TT,cur=null,busy=false;
 A(`<h2>Arked Pantas: Betul atau Palsu?</h2><p class="lead">Adakah pasangan ini betul? Kamu ada ${TT} saat. Jawapan salah menolak 3 saat.</p><div class="timer"><i id="tbar"></i></div><div class="hud"><span class="pill" id="asc">Skor 0</span><span class="pill" id="atm">${TT} s</span></div><div class="arc" id="aS"></div><div class="arcbtn"><button id="aT" style="background:var(--good);color:#032417">BETUL</button><button id="aF" style="background:var(--bad);color:#fff">PALSU</button></div><p class="small">Papan kekunci: ← Betul, → Palsu</p>`);
 const nx=()=>{const [a,b]=rnd(P),truth=Math.random()<.5;let m=b;if(!truth){const o=P.filter(p=>p[1]!==b);m=rnd(o.length?o:ALL.filter(p=>p[1]!==b))[1]}cur={truth:truth||m===b};$("aS").innerHTML=`<div><b style="color:var(--gold)">${tx(a)}</b><div style="opacity:.6;margin:6px 0">↓</div>${tx(m)}</div>`};
 const ans=v=>{if(busy||t<=0)return;busy=true;const ok=v===cur.truth;snd(ok);if(ok){score++;$("asc").textContent="Skor "+score}else{t=Math.max(0,t-3);$("aS").classList.add("shake")}setTimeout(()=>{busy=false;if(!$("aS"))return;$("aS").classList.remove("shake");if(t>0)nx()},ok?120:350)};
 $("aT").addEventListener("click",()=>ans(true));$("aF").addEventListener("click",()=>ans(false));
 const key=e=>{if(e.key==="ArrowLeft")ans(true);if(e.key==="ArrowRight")ans(false)};document.addEventListener("keydown",key);
 nx();G.tm=setInterval(()=>{t-=.1;const bar=$("tbar");if(!bar){clearInterval(G.tm);document.removeEventListener("keydown",key);return}bar.style.width=Math.max(0,t/TT*100)+"%";$("atm").textContent=Math.ceil(Math.max(0,t))+" s";
  if(t<=0){clearInterval(G.tm);document.removeEventListener("keydown",key);const best=Math.max(save.arked[G.ch]||0,score),nb=score>(save.arked[G.ch]||0);save.arked[G.ch]=best;PF.st.arked=Math.max(PF.st.arked,score);G.xp+=score*3;PF.coins+=Math.floor(score/2);bump("arked");if(score)markDay();
   endScreen({cup:CUP(score>=20?TC.gold[0]:score>=12?TC.silver[0]:TC.bronze[0]),title:nb?`Rekod baharu: ${score}!`:`Skor: ${score}`,msg:`Rekod terbaik bab ini: ${best}. Cuba capai 20 untuk lencana Jari Pantas.`,stats:[[score,"Skor"],["+"+score*3,"XP"],["+"+Math.floor(score/2),"Syiling"]]})}},100)}

/* ===== mod 2 pemain ===== */
function duel(){A(`<h2>Mod 2 Pemain</h2><p class="lead">Dua pemain bergilir menjawab 5 soalan setiap seorang dalam satu peranti. Siapa paling banyak betul, dia menang!</p>
 <div class="ctl" style="margin-bottom:10px"><label for="p1">Pemain 1</label><input class="inp" id="p1" value="Pemain 1" maxlength="20"></div><div class="ctl"><label for="p2">Pemain 2</label><input class="inp" id="p2" value="Pemain 2" maxlength="20"></div><div class="nav"><span></span><button class="btn" id="dgo">MULA</button></div>`);
 $("dgo").addEventListener("click",()=>{const nm=[$("p1").value.trim()||"Pemain 1",$("p2").value.trim()||"Pemain 2"],sc=[0,0],qs=shuf(C[G.ch].q.map((x,i)=>i)).slice(0,10),col=["#3d8bff","#ff4f6d"];let k=0;
  const nx=()=>{if(k===qs.length){PF.st.duels++;markDay();const w=sc[0]===sc[1]?-1:sc[0]>sc[1]?0:1;snd("win");
    return endScreen({cup:CUP(TC.gold[0]),title:w<0?"Seri!":`${nm[w]} menang!`,msg:"Main lagi dengan bab lain atau tukar giliran.",stats:[[sc[0],nm[0]],[sc[1],nm[1]]],again:"MAIN LAGI"})}
   const p=k%2;prog(k/qs.length*100);const qi=qs[k];k++;
   mcq({top:`<div class="turn" style="background:${col[p]}">Giliran: ${esc(nm[p])}</div><div class="small" style="margin-bottom:8px">${esc(nm[0])} ${sc[0]} : ${sc[1]} ${esc(nm[1])}</div>`,item:C[G.ch].q[qi],qi,next:nx,noRecord:true,onResult:ok=>{if(ok)sc[p]++}})};
  nx()})}

/* ===== ciri tambahan: bunyi, ganjaran, watak pemandu, cerita, peti, kad, kilat, lumba ===== */
const SFXK=["click","coin","flip","chest","gong","hop","heal","fire"];
function sfx(k){try{actx=actx||new AudioContext();if(actx.state==="suspended")actx.resume();const t=actx.currentTime;
 const T=(f1,f2,d,at,type,v)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type||"triangle";o.frequency.setValueAtTime(f1,t+at);o.frequency.exponentialRampToValueAtTime(f2,t+at+d);g.gain.setValueAtTime(v||.06,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d+.04);o.connect(g).connect(actx.destination);o.start(t+at);o.stop(t+at+d+.06)};
 if(k==="click")T(900,700,.04,0,"square",.025);
 else if(k==="coin"){T(1320,1320,.06,0,"square",.03);T(1760,1760,.12,.06,"square",.03)}
 else if(k==="flip")T(420,820,.08,0,"triangle",.05);
 else if(k==="hop")T(300,700,.12,0,"sine",.07);
 else if(k==="heal"){T(400,800,.2,0,"sine",.06);T(600,1200,.25,.15,"sine",.05)}
 else if(k==="fire"){T(200,900,.25,0,"sawtooth",.04);T(500,1500,.2,.15,"triangle",.05)}
 else if(k==="chest"){[523,659,784,1046,1318].forEach((f,i)=>T(f,f,.12,i*.08,"triangle",.07))}
 else if(k==="gong"){T(110,98,1.6,0,"sine",.16);T(220,196,1.2,0,"sine",.07);T(331,300,1,0,"sine",.04);[784,988,1175,1568].forEach((f,i)=>T(f,f,.16,.25+i*.1,"square",.03))}}catch(e){}}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest(".mi,.ob,.tool,.isl,.btn"))sfx("click")},true);

/* konfeti dan syiling */
function confetti(n){const box=document.createElement("div");box.className="confetti";const col=["#ffc83d","#ff4f6d","#2ee59d","#7cc4ff","#b06bff","#fff1b8"];
 for(let i=0;i<n;i++){const p=document.createElement("i");p.style.left=Math.random()*100+"vw";p.style.background=col[i%col.length];p.style.setProperty("--dx",(Math.random()*160-80)+"px");p.style.setProperty("--r",(Math.random()*720-360)+"deg");p.style.animationDelay=Math.random()*.4+"s";p.style.animationDuration=1.6+Math.random()*1.2+"s";box.appendChild(p)}
 document.body.appendChild(box);setTimeout(()=>box.remove(),3400)}
function coinFly(){const c=document.createElement("div");c.className="coinfly";c.innerHTML=COIN;document.body.appendChild(c);setTimeout(()=>sfx("coin"),250);setTimeout(()=>c.remove(),900)}
function dmg(host,t,cls){if(!host)return;const d=document.createElement("div");d.className="dmg "+(cls||"");d.textContent=t;host.appendChild(d);setTimeout(()=>d.remove(),1000)}
function levelUp(lv){const o=document.createElement("div");o.className="lvup";o.innerHTML=`<div class="lvin"><div class="lvk">NAIK TAHAP!</div><div class="lvn">${lv}</div><div class="lvs">Hebat! Teruskan belajar sambil main.</div><button class="btn" type="button">TERUSKAN</button></div>`;
 document.body.appendChild(o);sfx("gong");confetti(90);kiki(`Wah, kamu naik ke Tahap ${lv}!`,"happy",3500);o.querySelector("button").addEventListener("click",()=>o.remove());setTimeout(()=>o.remove(),6000)}

/* watak pemandu: Kiki si kenyalang ajaib (rekaan asli) */
const KIKI=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M30 18l20-14 20 14z" fill="#7b3cff" stroke="#fff" stroke-width="2"/><circle cx="50" cy="6" r="3" fill="#ffd84a"/><path d="M38 14l4 1-3 2z" fill="#ffd84a"/>
<ellipse cx="46" cy="62" rx="26" ry="30" fill="#1b1b2e" stroke="#fff" stroke-width="2"/><ellipse cx="48" cy="70" rx="15" ry="18" fill="#f3efe6"/><circle cx="46" cy="36" r="17" fill="#1b1b2e" stroke="#fff" stroke-width="2"/>
<path d="M52 24c14-12 34-10 44 0-4 6-28 8-42 8z" fill="#ff5a2a" stroke="#fff" stroke-width="2"/><path d="M56 32c18-4 34 2 42 12-6 8-30 8-44 2z" fill="#ffc83d" stroke="#fff" stroke-width="2"/><path d="M58 40c14 2 28 2 38 2" stroke="#b8701e" stroke-width="2"/>
<circle cx="50" cy="34" r="6" fill="#fff"/><circle cx="51" cy="34" r="3" fill="#0c1730"/><path d="M22 58c-10 6-14 18-10 26 8-4 14-12 16-20z" fill="#2b2b44" stroke="#fff" stroke-width="2"/><path d="M38 92l-4 6M54 92l4 6" stroke="#ffd84a" stroke-width="4" stroke-linecap="round"/></svg>`;
let kT;function kiki(msg,mood,ms){let k=$("kiki");if(!k){k=document.createElement("div");k.id="kiki";k.innerHTML=`<div class="kb" id="kikiB"></div><button class="kw" type="button" aria-label="Kiki, watak pemandu">${KIKI}</button>`;document.body.appendChild(k);
  k.querySelector(".kw").addEventListener("click",()=>{const b=$("kikiB");if(b.classList.contains("on"))b.classList.remove("on");else kikiTip()})}
 const b=$("kikiB");b.textContent=msg;b.classList.add("on");k.className=mood||"";void k.offsetWidth;k.classList.add("go");clearTimeout(kT);if(ms!==0)kT=setTimeout(()=>{b.classList.remove("on");k.classList.remove("go")},ms||3200)}
const PUJI=["Tepat!","Bijak!","Hebat!","Power!","Teruskan!","Mantap!","Syabas!"],SEMANGAT=["Tak apa, cuba lagi!","Baca penerangan tu, ya.","Hampir dah!","Salah itu cara belajar."];
let kc=0;function kikiReact(ok){kc++;if(ok&&kc%3!==1)return;kiki(ok?rnd(PUJI):rnd(SEMANGAT),ok?"happy":"sad",1600)}
function kikiTip(){const c=C[sel];kiki(c?plain(c.kod).slice(0,140):"Tekan pulau untuk mula!","",5000)}

/* cerita pulau */
const STOR={Sains:["Kristal Sains","makmal kampung gelap gelita"],Matematik:["Kristal Nombor","semua jam dan timbangan di pasar kampung kacau-bilau"]};
function story(i,end){const c=C[i],nm=bossName(i),[kr,kacau]=STOR[SUBJ.name]||["Kristal Ilmu","kampung kacau-bilau"];
 const txt=end?`Syabas! ${nm} sudah ditumpaskan. ${kr} Pulau ${c.s} kembali bersinar, dan penduduk kampung bersorak untuk kamu!`
  :`Pulau ${c.s} dalam bahaya! ${nm} telah mencuri ${kr} pulau ini, jadi ${kacau}. Penduduk kampung perlukan wira. Baca Kad Ilmu, berlatih dengan permainan, kemudian tumpaskan ${nm} untuk dapatkan kristal itu semula!`;
 if(!end){save.story[i]=1;putS()}
 modal(end?"Pulau diselamatkan!":`Cerita ${BAB} ${i+1}`,`<div class="story">${bossSVG(c,i).replace('id="bossv"','').replace('class="bossv"','class="stbos"')}<div class="stk">${KIKI}</div><p class="sttx" data-say="${esc(txt)}">${esc(txt)}</p>${SPK}<div class="r"><button class="btn" id="stGo">${end?"TERUSKAN":"SAYA SEDIA!"}</button></div></div>`);
 $("stGo").addEventListener("click",()=>{if(window.stopSay)stopSay();$("modal").hidden=true;refreshTop()});
 $("mBody").querySelector(".spk").addEventListener("click",e=>{e.stopPropagation();say(txt,e.currentTarget)})}

/* intro bos */
function bossIntro(){const c=C[G.ch];A(`<div class="bintro">${bossSVG(c,G.ch).replace('id="bossv"','id="bossv"')}<div class="bik">BOS MUNCUL!</div><h2>${esc(bossName(G.ch))}</h2><p class="lead">"Hahaha! Jawab soalan aku kalau berani! Setiap jawapan betul menyerang aku. Salah dua kali berturut-turut, aku pulih!"</p><button class="btn" id="bgo">MULA LAWAN!</button></div>`);
 sfx("gong");$("bgo").addEventListener("click",bossQ)}

/* peti harta karun dan kad koleksi */
const RAR={biasa:["Biasa","#c9d2e6"],jarang:["Jarang","#5ab8ff"],legenda:["Legenda","#ffc83d"]};
function card(i,r){const c=C[i];return `<div class="kc ${r||"lock"}" style="--c1:${c.c[0]};--c2:${c.c[1]}"><div class="kci">${r?`<span class="kr">${RAR[r][0].toUpperCase()}</span><svg viewBox="0 0 200 200">${EMB[c.e]||""}</svg><b>${esc(c.s)}</b><small>${BAB} ${i+1}</small>`:`<span class="kq">?</span><small>${BAB} ${i+1}</small>`}</div></div>`}
function chest(i,newCard,first){const all=[...PAL.filter(p=>p[2]>0).map(p=>[p[0],p[1],"c"]),...HATS.map(h=>[h[0],h[1],"h"]),...PETS.map(p=>[p[0],p[1],"p"])].filter(x=>!PF.items.includes(x[0]));
 const item=Math.random()<.4&&all.length?rnd(all):null,coins=item?0:15+Math.floor(Math.random()*36);
 const o=document.createElement("div");o.className="lvup";o.innerHTML=`<div class="lvin chestbox"><div class="lvk">PETI HARTA KARUN!</div><p class="lead">Tekan peti untuk buka.</p><button class="chest" type="button" aria-label="Buka peti"><svg viewBox="0 0 120 100"><path d="M14 44h92v48H14z" fill="#9a5a24" stroke="#fff1b8" stroke-width="4"/><path d="M14 44c0-24 18-34 46-34s46 10 46 34z" fill="#b8702e" stroke="#fff1b8" stroke-width="4" class="lid"/><rect x="52" y="40" width="16" height="20" rx="3" fill="#ffd84a" stroke="#fff" stroke-width="2"/><path d="M14 64h92" stroke="#ffd84a" stroke-width="5"/></svg></button><div id="chOut"></div></div>`;
 document.body.appendChild(o);const b=o.querySelector(".chest");
 b.addEventListener("click",()=>{if(b.classList.contains("open"))return;b.classList.add("shake2");sfx("hop");setTimeout(()=>{b.classList.remove("shake2");b.classList.add("open");sfx("chest");confetti(60);
  let h="";if(item){PF.items.push(item[0]);h+=`<div class="rew">${AVS(Object.assign({},PF.eq,{[item[2]]:item[0]}))}<b>Hadiah: ${esc(item[1])}!</b><small>Pakai di Kedai Avatar.</small></div>`}else{PF.coins+=coins;h+=`<div class="rew"><span class="bigc">${COIN}</span><b>+${coins} syiling!</b></div>`}
  if(newCard)h+=`<div class="rew"><div class="kcwrap">${card(i,newCard)}</div><b>Kad ${RAR[newCard][0]} baharu!</b><small>${newCard==="legenda"?"Sempurna, tiada nyawa hilang!":newCard==="jarang"?"Tumpaskan bos tanpa hilang nyawa untuk kad Legenda.":"Hilang kurang nyawa untuk kad Jarang atau Legenda."}</small></div>`;
  putP();o.querySelector("#chOut").innerHTML=h+`<button class="btn" type="button" id="chOk">AMBIL</button>`;
  o.querySelector("#chOk").addEventListener("click",()=>{o.remove();if(first)story(i,true)})},700)})}
function album(){const n=Object.keys(save.cards).length;modal(`Album Kad ${SUBJ.name}`,`<p class="lead">Kumpul kad dengan menumpaskan bos setiap pulau. <b style="color:var(--gold)">${n}/${C.length}</b> kad dikumpul. Tumpaskan bos tanpa hilang nyawa untuk kad Legenda.</p><div class="album">${C.map((c,i)=>card(i,save.cards[i])).join("")}</div>`)}

/* cabaran kilat harian */
function kilatQ(){const t=ymd();let h=11;for(const ch of t+SUBJ.key)h=(h*31+ch.charCodeAt(0))%100003;const ok=C.map((c,i)=>i).filter(i=>unlocked(i)),ch=ok[h%ok.length],qs=C[ch].q.filter(q=>Array.isArray(q[2]));return [ch,C[ch].q.indexOf(qs[h%qs.length])]}
function kilat(){const K=PF.kilat||{},t=ymd();if(K.date===t){A(`<div class="bintro"><div class="bik">CABARAN KILAT</div><h2>Sudah dijawab hari ini</h2><p class="lead">Datang semula esok untuk soalan baharu. Api kilat kamu: <b style="color:var(--gold)">${K.streak||0}</b> hari.</p><button class="btn" id="kb">KEMBALI KE PETA</button></div>`);$("kb").addEventListener("click",()=>$("quit").click());return}
 const [ch,qi]=kilatQ();G.ch=ch;A(`<div class="bintro"><div class="bik">⚡ CABARAN KILAT HARIAN</div><h2>Satu soalan. Satu peluang.</h2><p class="lead">Soalan daripada ${BAB} ${ch+1}: ${esc(C[ch].n)}. Jawab betul sebelum masa tamat untuk syiling bonus dan api kilat!</p><button class="btn" id="kgo">MULA!</button></div>`);
 $("kgo").addEventListener("click",()=>{mcq({top:`<div class="lead">⚡ Cabaran Kilat · Api kilat: ${K.streak||0} hari</div>`,item:C[ch].q[qi],qi,timed:true,noRecord:true,onResult:ok=>{const y=new Date();y.setDate(y.getDate()-1);const st=ok?(K.date===ymd(y)?(K.streak||0)+1:1):0,bonus=ok?10+5*Math.min(st,6):0;PF.kilat={date:t,streak:st};PF.coins+=bonus;if(ok){G.xp+=20;markDay();sfx("fire");confetti(40)}putP();
  setTimeout(()=>dmg($("arena"),ok?`+${bonus} syiling · api ${st} hari`:"Api kilat padam","heal"),200)},next:()=>endScreen({cup:ok2cup(),title:PF.kilat.streak?"Cabaran kilat berjaya!":"Cuba lagi esok!",msg:PF.kilat.streak?`Api kilat kamu ${PF.kilat.streak} hari. Jawab setiap hari supaya bonus syiling bertambah.`:"Esok ada soalan baharu. Baca Kad Ilmu dahulu supaya lebih bersedia.",stats:[[PF.kilat.streak+" hari","Api kilat"],["+"+G.xp,"XP"]],again:"KE PETA"})})})}
const ok2cup=()=>`<svg viewBox="0 0 100 100"><path d="M56 6L22 56h22l-6 38 36-54H52z" fill="#ffc83d" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`;

/* lumba hantu */
function lumba(){const bank=C[G.ch].q,idx=shuf(bank.map((x,i)=>i)).slice(0,10),gh=save.ghost[G.ch];G.el=0;G.t0=0;G.sp=[];let k=0;
 const track=()=>{const me=k/idx.length,gi=gh?gh.sp.filter(v=>v<=G.el+(G.t0?Date.now()-G.t0:0)).length/idx.length:0;
  return `<div class="race"><div class="lane"><span class="rn me" style="left:calc(${me*100}% - ${me*36}px)">${AVS(null)}</span><span class="fin"></span></div>${gh?`<div class="lane"><span class="rn gh" id="ghR" style="left:calc(${gi*100}% - ${gi*36}px)">${AVS(null)}</span><span class="fin"></span></div>`:""}<div class="rinfo"><span>Kamu</span><b id="rT">0.0 s</b>${gh?`<span>Hantu rekod: ${gh.t.toFixed(1)} s</span>`:"<span>Tiada rekod lagi, buat rekod pertama!</span>"}</div></div>`};
 clearInterval(G.rt);G.rt=setInterval(()=>{const el=G.el+(G.t0?Date.now()-G.t0:0);if(!$("rT")){return}$("rT").textContent=(el/1000).toFixed(1)+" s";const r=$("ghR");if(r&&gh){const gi=gh.sp.filter(v=>v<=el).length/idx.length;r.style.left=`calc(${gi*100}% - ${gi*36}px)`}},100);
 const nx=()=>{if(k>=idx.length){clearInterval(G.rt);const tt=G.el/1000,win=!gh||tt<gh.t;if(win)save.ghost[G.ch]={t:tt,sp:G.sp};const p=Math.round(G.ok/G.n*100);putS();
   if(win)confetti(60);return endScreen({cup:win?CUP(TC.gold[0]):CUP(TC.bronze[0]),title:win?(gh?"Kamu kalahkan hantu!":"Rekod pertama dicipta!"):"Hantu menang kali ini",msg:win?`Masa ${tt.toFixed(1)} saat. Hantu baharu akan berlari ikut rekod ini.`:`Masa ${tt.toFixed(1)} saat. Rekod ${gh.t.toFixed(1)} saat. Jawapan salah menambah 5 saat.`,stats:[[tt.toFixed(1)+" s","Masa"],[p+"%","Ketepatan"],["+"+G.xp,"XP"]],again:"LUMBA LAGI"})}
  prog(k/idx.length*100);const qi=idx[k];G.t0=Date.now();
  mcq({top:track(),item:bank[qi],qi,next:()=>{k++;nx()},onResult:ok=>{G.el+=Date.now()-G.t0+(ok?0:5000);G.t0=0;G.sp.push(G.el);if(!ok)dmg($("arena"),"+5 s")}})};
 nx()}

/* butang tambahan di bar alat */
(function(){const t=document.querySelector(".tools");if(!t)return;const mk=(id,txt)=>{const b=document.createElement("button");b.className="tool";b.id=id;b.type="button";b.innerHTML=txt;t.prepend(b);return b};
 const al=mk("btnAlbum",`Album Kad <b id="albN"></b>`),kl=mk("btnKilat",`⚡ Kilat Harian`);
 al.addEventListener("click",album);kl.addEventListener("click",()=>start(sel,"kilat"))})();
const _rt=refreshTop;refreshTop=function(){_rt();const n=$("albN");if(n)n.textContent=Object.keys(save.cards).length+"/"+C.length;const k=$("btnKilat");if(k)k.classList.toggle("hot",(PF.kilat||{}).date!==ymd())};
setTimeout(()=>{if(!save.story[sel]&&!G)story(sel);else kiki(KID?"Hai! Saya Kiki. Tekan saya untuk petua.":"Hai! Saya Kiki. Tekan saya bila perlukan petua.","happy",4000)},900);

/* mula */
daily();if(!C[sel]||!unlocked(sel))sel=0;drawHome();checkBadges();
}
