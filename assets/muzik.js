/* Muzik latar ringkas untuk halaman ujian (Web Audio, tiada fail muzik). Ikut tetapan muzik dalam profil "belajarProfil". */
(function(){
const TH={bpm:116,m:[72,0,76,79,81,0,79,76,74,0,77,81,79,0,76,0,72,74,76,79,81,79,76,74,72,0,76,74,72,0,0,0],b:[48,0,55,0,53,0,55,0,50,0,57,0,55,0,52,0,48,0,55,0,53,0,55,0,43,0,50,0,48,0,0,0],k:"x...x...",h:".x.x"};
const getP=()=>{try{return JSON.parse(localStorage.getItem("belajarProfil")||"{}")||{}}catch(e){return {}}};
const on=()=>getP().music!==false;
let ctx=null,gain=null,timer=null,step=0,next=0,NB=null;
const hz=n=>440*Math.pow(2,(n-69)/12);
function tone(f,t,d,type,v){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(gain);o.start(t);o.stop(t+d+.02)}
function noise(t){if(!NB){NB=ctx.createBuffer(1,ctx.sampleRate*.1,ctx.sampleRate);const c=NB.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=Math.random()*2-1}const s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter();f.type="highpass";f.frequency.value=6000;s.buffer=NB;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.03);s.connect(f).connect(g).connect(gain);s.start(t);s.stop(t+.05)}
function tick(){const st=60/TH.bpm/2;while(next<ctx.currentTime+.2){const i=step%32,t=next;
 if(TH.m[i])tone(hz(TH.m[i]),t,st*.9,"square",.45);if(TH.b[i])tone(hz(TH.b[i]),t,st*.95,"triangle",.9);
 if(TH.k[i%8]==="x"){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);g.gain.setValueAtTime(1.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(gain);o.start(t);o.stop(t+.16)}
 if(TH.h[i%4]==="x")noise(t);next+=st;step++}}
function start(){if(timer||!on()||document.hidden)return;try{ctx=ctx||new AudioContext();if(ctx.state==="suspended")ctx.resume();if(!gain){gain=ctx.createGain();gain.gain.value=.045;gain.connect(ctx.destination)}}catch(e){return}step=0;next=ctx.currentTime+.08;timer=setInterval(tick,40);tick()}
function stop(){clearInterval(timer);timer=null}
function label(){const b=document.getElementById("btnMus");if(b){b.textContent="Muzik: "+(on()?"Hidup":"Mati");b.setAttribute("aria-pressed",on())}}
function toggle(){const p=getP();p.music=!on();try{localStorage.setItem("belajarProfil",JSON.stringify(p))}catch(e){}if(on())start();else stop();label()}
document.addEventListener("pointerdown",e=>{if(e.target.closest&&e.target.closest("#btnMus"))return;start()},{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else if(on()&&ctx)start()});
document.addEventListener("DOMContentLoaded",()=>{label();const b=document.getElementById("btnMus");if(b)b.addEventListener("click",toggle)});
window.Muzik={start,stop,toggle};
})();
