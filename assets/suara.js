/* Baca kuat soalan dalam Bahasa Melayu (Web Speech API).
   - Tunggu senarai suara siap (iPhone/iPad memuatkannya lambat), pilih suara Melayu, jika tiada guna Indonesia.
   - Pecahkan teks kepada ayat pendek supaya tidak terhenti atau berulang.
   - Tekan sekali lagi semasa sedang membaca untuk berhenti. */
(function(){
const S=window.speechSynthesis;
let voice=null,last="",timer=null,token=0;
function pick(){if(!S)return;const v=S.getVoices()||[];
 voice=v.find(x=>/^ms([-_]|$)/i.test(x.lang))||v.find(x=>/^id([-_]|$)/i.test(x.lang))||v.find(x=>/malay|melayu|indones/i.test(x.name))||null}
if(S){pick();try{S.addEventListener("voiceschanged",pick)}catch(e){S.onvoiceschanged=pick}}
function clean(t){return String(t)
 .replace(/×/g," darab ").replace(/÷/g," bahagi ").replace(/=/g," sama dengan ").replace(/−/g," tolak ").replace(/\+/g," tambah ")
 .replace(/RM ?(\d)/g,"R M $1").replace(/(\d+)\/(\d+)/g,"$1 per $2").replace(/cm²/g," sentimeter persegi").replace(/cm³/g," sentimeter padu")
 .replace(/(\d) (\d{3})/g,"$1$2").replace(/_{2,}/g," kosong ").replace(/…/g,".").replace(/[“”"]/g,"").replace(/\s+/g," ").trim()}
function chunks(t){const out=[];t.replace(/([.?!:])\s+/g,"$1\n").split("\n").forEach(s=>{while(s.length>160){let k=s.lastIndexOf(",",160);if(k<40)k=s.lastIndexOf(" ",160);if(k<40)k=160;out.push(s.slice(0,k));s=s.slice(k+1)}if(s.trim())out.push(s)});return out}
function stop(){token++;clearTimeout(timer);try{S.cancel()}catch(e){}last=""}
window.sayMs=function(text){if(!S)return false;const t=clean(text);if(!t)return false;
 const busy=S.speaking||S.pending;
 if(busy&&t===last){stop();return true}            /* tekan lagi = berhenti */
 stop();last=t;if(!voice)pick();const my=token,parts=chunks(t);let i=0;
 const next=()=>{if(my!==token||i>=parts.length){if(my===token)last="";return}
  const u=new SpeechSynthesisUtterance(parts[i++]);if(voice){u.voice=voice;u.lang=voice.lang}else u.lang="id-ID";u.rate=.9;u.pitch=1.05;
  u.onend=()=>{if(my===token)timer=setTimeout(next,60)};u.onerror=()=>{if(my===token)last=""};
  try{S.resume()}catch(e){}S.speak(u)};
 timer=setTimeout(next,150);                        /* beri masa selepas cancel (pepijat Safari) */
 return true};
window.stopSay=stop;
document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});
})();
