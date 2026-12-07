/* Baca kuat soalan dalam Bahasa Melayu (Web Speech API).
   - Tunggu senarai suara siap (iPhone/iPad memuatkannya lambat), pilih suara Melayu, jika tiada guna Indonesia.
   - Baca ayat demi ayat supaya tidak tersangkut atau berulang.
   - Butang: Dengar → (sedang baca) Jeda → (dijeda) Sambung. Jeda dibuat sendiri ikut ayat, jadi berfungsi di semua telefon. */
(function(){
const S=window.speechSynthesis;
let voice=null,cur=null,timer=null,token=0;
function pick(){if(!S)return;const v=S.getVoices()||[];
 voice=v.find(x=>/^ms([-_]|$)/i.test(x.lang))||v.find(x=>/^id([-_]|$)/i.test(x.lang))||v.find(x=>/malay|melayu|indones/i.test(x.name))||null}
if(S){pick();try{S.addEventListener("voiceschanged",pick)}catch(e){S.onvoiceschanged=pick}}
function clean(t){return String(t)
 .replace(/×/g," darab ").replace(/÷/g," bahagi ").replace(/=/g," sama dengan ").replace(/−/g," tolak ").replace(/\+/g," tambah ")
 .replace(/RM ?(\d)/g,"R M $1").replace(/(\d+)\/(\d+)/g,"$1 per $2").replace(/cm²/g," sentimeter persegi").replace(/cm³/g," sentimeter padu")
 .replace(/(\d) (\d{3})/g,"$1$2").replace(/_{2,}/g," kosong ").replace(/…/g,".").replace(/[“”"]/g,"").replace(/\s+/g," ").trim()}
function chunks(t){const out=[];t.replace(/([.?!:])\s+/g,"$1\n").split("\n").forEach(s=>{while(s.length>160){let k=s.lastIndexOf(",",160);if(k<40)k=s.lastIndexOf(" ",160);if(k<40)k=160;out.push(s.slice(0,k));s=s.slice(k+1)}if(s.trim())out.push(s)});return out}
function label(btn,txt,state){if(!btn)return;const l=btn.querySelector(".spl");if(l)l.textContent=txt;btn.dataset.st=state;btn.setAttribute("aria-label",txt==="Dengar"?"Dengar soalan":txt+" bacaan")}
function halt(){token++;clearTimeout(timer);try{S.cancel()}catch(e){}}
function play(){if(!cur)return;const my=++token,c=cur;label(c.btn,"Jeda","on");
 const next=()=>{if(my!==token||cur!==c)return;if(c.i>=c.parts.length){label(c.btn,"Dengar","");cur=null;return}
  const u=new SpeechSynthesisUtterance(c.parts[c.i]);if(voice){u.voice=voice;u.lang=voice.lang}else u.lang="id-ID";u.rate=.9;u.pitch=1.05;
  u.onend=()=>{if(my===token&&cur===c){c.i++;timer=setTimeout(next,60)}};
  u.onerror=e=>{if(my===token&&cur===c&&e&&e.error!=="interrupted"&&e.error!=="canceled"){c.i++;timer=setTimeout(next,60)}};
  try{S.resume()}catch(e){}S.speak(u)};
 timer=setTimeout(next,150)}                        /* beri masa selepas cancel (pepijat Safari) */
function stop(){halt();if(cur)label(cur.btn,"Dengar","");cur=null}
window.sayMs=function(text,btn){if(!S)return false;const t=clean(text);if(!t)return false;
 if(cur&&cur.t===t&&cur.btn===(btn||null)){
  if(cur.paused){cur.paused=false;play()}else{halt();cur.paused=true;label(cur.btn,"Sambung","pause")}
  return true}
 stop();if(!voice)pick();cur={t,parts:chunks(t),i:0,btn:btn||null,paused:false};play();return true};
window.stopSay=stop;
document.addEventListener("visibilitychange",()=>{if(document.hidden&&cur&&!cur.paused){halt();cur.paused=true;label(cur.btn,"Sambung","pause")}});
})();
