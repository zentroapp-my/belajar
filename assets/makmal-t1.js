/* Makmal Maya: eksperimen Sains Tingkatan 1 (KSSM, termasuk 8 eksperimen wajib KPM) */
(function(){
const EKS=window.EKS=window.EKS||{};
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" fill="${o.c||"#fff"}" font-family="Nunito,sans-serif" font-weight="${o.w||800}" font-size="${o.s||13}" text-anchor="${o.a||"middle"}">${E(s)}</text>`;
const SV=b=>`<svg viewBox="0 0 400 240" class="mk-svg"><rect width="400" height="240" fill="#141a3e"/>${b}</svg>`;
const nz=(v,d)=>v+(Math.random()*2-1)*d;
const lerp=(a,b,t)=>a+(b-a)*t;
const RAD=Math.PI/180;

/* ---------- Bab 1 · Bandul ringkas (Eksperimen wajib 1) ---------- */
EKS.bandul={t:"Panjang Bandul dan Tempoh Ayunan",tahap:"Tingkatan 1",c:"#7cc4ff",
 cerita:"Di rumah datuk ada jam dinding lama yang berbandul. Datuk kata, kalau jam itu terlalu laju, bandulnya perlu <b>dipanjangkan</b> sedikit. Betulkah panjang bandul mengubah kelajuan ayunan?",
 tujuan:"Mengkaji bagaimana panjang bandul mempengaruhi tempoh ayunannya.",
 situasi:"Bandul jam datuk berayun dengan kelajuan berbeza apabila panjangnya diubah.",
 masalah:["Bagaimanakah panjang bandul mempengaruhi tempoh ayunannya?","Mengapakah jam datuk berwarna perang?","Berapakah berat ladung bandul?"],
 hipotesis:["Semakin panjang bandul, semakin panjang tempoh ayunannya.","Semakin panjang bandul, semakin pendek tempoh ayunannya.","Panjang bandul tidak mempengaruhi apa-apa."],
 mv:{n:"Panjang bandul",v:[10,20,30,40,50].map(l=>({k:String(l),l:l+" cm",L:l}))},
 rv:{n:"Masa untuk 10 ayunan lengkap",u:"s",dp:1,tol:0.3,step:0.1},malar:["Jisim ladung bandul","Sudut lepasan bandul","Bilangan ayunan (10 ayunan)"],
 radas:["Kaki retort dan pengapit","Benang","Ladung bandul","Pembaris meter","Jam randik"],bukan:["Termometer","Bikar","Magnet"],
 prosedur:["Ikat ladung pada benang dan gantung pada kaki retort dengan panjang 10 cm.","Tarik ladung ke tepi pada sudut yang kecil dan lepaskan.","Mulakan jam randik dan kira 10 ayunan lengkap.","Rekod masa untuk 10 ayunan lengkap.","Ulang dengan panjang 20 cm, 30 cm, 40 cm dan 50 cm."],
 arahan:"Pilih panjang bandul, tekan MULA, kemudian baca jam randik selepas 10 ayunan lengkap.",
 hasil:v=>Math.round(nz(20*Math.PI*Math.sqrt(v.L/100/9.81),0.1)*10)/10,graf:"garis",alat:{k:"jamRandik",dp:1},masa:4200,
 lukis(el,v,t){const len=40+v.L*3,a=t>0&&t<1?22*Math.cos(t*10*2*Math.PI):22,x=200+len*Math.sin(a*RAD),y=30+len*Math.cos(a*RAD),n=Math.min(10,Math.floor(t*10+.001));
  el.innerHTML=SV(`<rect x="120" y="20" width="160" height="10" fill="#9aa8d8"/><rect x="270" y="20" width="10" height="210" fill="#9aa8d8"/><path d="M200 30L${x} ${y}" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="12" fill="#ffc83d" stroke="#fff" stroke-width="2"/>
  <path d="M200 30v${len}" stroke="rgba(255,255,255,.2)" stroke-dasharray="4 4"/>${T(70,60,v.l,{s:14,c:"#7cc4ff"})}${T(70,110,"Ayunan",{s:12})}<text x="70" y="140" fill="#ffc83d" font-family="Chakra Petch,monospace" font-weight="700" font-size="28" text-anchor="middle">${n} / 10</text>`)},
 tafsir:["Semakin panjang bandul, semakin lama masa untuk 10 ayunan.","Semakin panjang bandul, semakin singkat masa untuk 10 ayunan.","Masa untuk 10 ayunan sama bagi semua panjang."],
 kesimpulan:["Tempoh ayunan bandul bertambah apabila panjang bandul bertambah.","Tempoh ayunan bergantung kepada warna ladung.","Bandul pendek berayun lebih perlahan."],
 sebab:"Bandul yang lebih panjang perlu bergerak dalam lengkok yang lebih besar untuk setiap ayunan, jadi ia mengambil masa lebih lama untuk satu ayunan lengkap. Kita kira 10 ayunan, bukan satu, supaya ralat semasa menekan jam randik menjadi kecil.",
 harian:"Jam dinding berbandul diselaraskan dengan memanjangkan bandul (jam menjadi perlahan) atau memendekkannya (jam menjadi laju). Buaian di taman permainan juga berayun lebih perlahan jika rantainya panjang."};

/* ---------- Bab 2 · Fotosintesis (Eksperimen wajib 2) ---------- */
const daun=(blue,vari,label,cx)=>`<g transform="translate(${cx} 120)"><path d="M0-70C50-60 70-10 0 70C-70-10-50-60 0-70z" fill="${blue==null?"#3fa86a":blue?"#1a1f6b":"#c9a25a"}" stroke="#fff" stroke-width="3"/>${vari?`<path d="M0-70C-50-60-70-10 0 70C-20 20-30-20 0-70z" fill="${blue==null?"#f2f6ff":"#c9a25a"}" opacity=".95"/>`:""}<path d="M0-70V70" stroke="rgba(255,255,255,.5)" stroke-width="2"/>${T(0,95,label,{s:12})}</g>`;
const KANJI=["Biru tua (ada kanji)","Perang (tiada kanji)"];
function foto(key,o){EKS[key]={t:o.t,tahap:"Tingkatan 1",c:"#2ee59d",cerita:o.cerita,tujuan:o.tujuan,situasi:o.situasi,masalah:o.masalah,hipotesis:o.hipotesis,
 mv:{n:o.mvn,v:o.v},rv:{n:"Warna daun selepas ujian iodin",pilih:KANJI,soal:"Selepas daun direndam dalam larutan iodin, apakah warnanya?"},malar:o.malar,
 radas:["Tumbuhan berpasu (telah dinyahkanji)","Larutan iodin","Etanol","Bikar dan air panas","Tabung didih","Piring petri",...(o.radasX||[])],bukan:["Magnet","Neraca spring","Termometer klinik"],
 prosedur:["Nyahkanji tumbuhan dengan meletakkannya dalam gelap selama 48 jam.",o.sedia,"Letakkan susunan di bawah cahaya matahari selama 4 hingga 6 jam.","Petik daun, rebus dalam air panas, kemudian dalam etanol untuk menyingkirkan klorofil.","Bilas daun dan titiskan larutan iodin, kemudian perhatikan warnanya."],
 arahan:"Pilih susunan, tekan MULA untuk menjalankan ujian kanji, kemudian rekod warna daun.",
 hasil:v=>v.ok?KANJI[0]:KANJI[1],masa:3200,
 lukis(el,v,t){const done=t>=.75,blue=t<.2?null:done?!!v.ok:null;el.innerHTML=SV(`${o.scene(v,t)}${daun(blue,v.vari,t<.2?"daun asal":done?"selepas iodin":"merebus…",270)}${t>.2&&t<.75?`<rect x="210" y="190" width="120" height="30" rx="6" fill="rgba(124,196,255,.4)"/>${[0,1,2].map(i=>`<circle cx="${230+i*35}" cy="${200-((t*300+i*20)%30)}" r="4" fill="#d8ecff"/>`).join("")}`:""}`)},
 tafsir:o.tafsir,kesimpulan:o.kesimpulan,sebab:o.sebab,harian:o.harian}}
const pasu=(x,lbl,extra)=>`<g transform="translate(${x} 0)"><path d="M-28 200h56l-8 30h-40z" fill="#c97a3a"/><path d="M0 200v-80" stroke="#2ee59d" stroke-width="5"/><ellipse cx="-16" cy="140" rx="16" ry="8" fill="#3fa86a"/><ellipse cx="16" cy="125" rx="16" ry="8" fill="#3fa86a"/>${extra||""}${T(0,22,lbl,{s:11,c:"#ffc83d"})}</g>`;
foto("fotoCahaya",{t:"Cahaya untuk Fotosintesis",cerita:"Pokok bunga ibu yang diletak di dalam stor gelap semakin layu, tetapi pokok di tepi tingkap subur. Adakah tumbuhan memerlukan <b>cahaya</b> untuk membuat makanan?",
 tujuan:"Mengkaji keperluan cahaya untuk fotosintesis.",situasi:"Tumbuhan dalam gelap tidak subur berbanding tumbuhan di bawah cahaya.",
 masalah:["Adakah cahaya diperlukan untuk fotosintesis?","Adakah pokok suka warna gelap?","Berapakah tinggi pokok bunga ibu?"],
 hipotesis:["Cahaya diperlukan untuk fotosintesis.","Fotosintesis berlaku lebih baik dalam gelap.","Cahaya merosakkan daun."],
 mvn:"Kehadiran cahaya",v:[{k:"A",l:"A: di bawah cahaya",ok:1,s:0},{k:"B",l:"B: dalam kotak gelap",ok:0,s:1}],
 malar:["Jenis tumbuhan","Tempoh pendedahan","Bekalan air dan udara"],radasX:["Kotak gelap"],sedia:"Letakkan pasu A di bawah cahaya dan pasu B di dalam kotak gelap.",
 scene:(v,t)=>v.s?`<rect x="40" y="40" width="130" height="190" fill="#05081a" stroke="#555" stroke-width="3"/>${pasu(105,"B: kotak gelap")}`:`<circle cx="60" cy="50" r="20" fill="#ffd23f"/>${pasu(105,"A: cahaya")}`,
 tafsir:["Daun di bawah cahaya bertukar biru tua, daun dalam gelap kekal perang.","Kedua-dua daun bertukar biru tua.","Kedua-dua daun kekal perang."],
 kesimpulan:["Cahaya diperlukan untuk fotosintesis.","Gelap diperlukan untuk fotosintesis.","Iodin diperlukan untuk fotosintesis."],
 sebab:"Klorofil menyerap tenaga cahaya untuk menukar karbon dioksida dan air kepada glukosa, yang kemudian disimpan sebagai kanji. Tanpa cahaya, tiada kanji dihasilkan, jadi iodin kekal perang.",
 harian:"Petani menanam sayur di kawasan terbuka, dan pokok hiasan dalam rumah perlu diletak dekat tingkap."});
foto("fotoKlorofil",{t:"Klorofil untuk Fotosintesis",cerita:"Saif nampak daun pokok puding di sekolah berwarna hijau dan putih. Adakah bahagian putih yang tiada <b>klorofil</b> juga membuat makanan?",
 tujuan:"Mengkaji keperluan klorofil untuk fotosintesis.",situasi:"Daun berbelang (bervariegasi) mempunyai bahagian hijau dan bahagian putih.",
 masalah:["Adakah klorofil diperlukan untuk fotosintesis?","Mengapakah daun berbelang cantik?","Berapakah bilangan daun pokok puding?"],
 hipotesis:["Klorofil diperlukan untuk fotosintesis.","Bahagian putih daun menghasilkan lebih banyak kanji.","Klorofil tidak berkaitan dengan fotosintesis."],
 mvn:"Bahagian daun",v:[{k:"H",l:"Bahagian hijau",ok:1,s:0},{k:"P",l:"Bahagian putih",ok:0,s:1,vari:1}],
 malar:["Daun yang sama","Tempoh pendedahan cahaya","Kepekatan larutan iodin"],radasX:["Daun berbelang (bervariegasi)"],sedia:"Lukis corak bahagian hijau dan putih pada daun berbelang sebelum ujian.",
 scene:(v,t)=>`<circle cx="60" cy="50" r="20" fill="#ffd23f"/>${daun(null,1,"daun berbelang",110)}${T(110,26,v.s?"uji bahagian putih":"uji bahagian hijau",{s:12,c:"#ffc83d"})}`,
 tafsir:["Bahagian hijau bertukar biru tua, bahagian putih kekal perang.","Kedua-dua bahagian bertukar biru tua.","Bahagian putih bertukar biru tua."],
 kesimpulan:["Klorofil diperlukan untuk fotosintesis.","Warna putih diperlukan untuk fotosintesis.","Daun berbelang tidak menjalankan fotosintesis."],
 sebab:"Klorofil ialah pigmen hijau dalam kloroplas yang menyerap tenaga cahaya. Bahagian putih tiada klorofil, jadi tiada fotosintesis dan tiada kanji di bahagian itu.",
 harian:"Sebab itu kebanyakan tumbuhan berwarna hijau, dan daun yang menguning tidak lagi membuat makanan dengan baik."});
foto("fotoCO2",{t:"Karbon Dioksida untuk Fotosintesis",cerita:"Udara yang kita hembus mengandungi karbon dioksida. Tumbuhan pula dikatakan 'menyedut' gas itu. Adakah tumbuhan benar-benar memerlukan <b>karbon dioksida</b> untuk membuat makanan?",
 tujuan:"Mengkaji keperluan karbon dioksida untuk fotosintesis.",situasi:"Tumbuhan di kawasan yang banyak karbon dioksida tumbuh subur.",
 masalah:["Adakah karbon dioksida diperlukan untuk fotosintesis?","Adakah oksigen membuat daun hijau?","Berapakah isi padu kelalang?"],
 hipotesis:["Karbon dioksida diperlukan untuk fotosintesis.","Karbon dioksida menghalang fotosintesis.","Tumbuhan tidak memerlukan gas."],
 mvn:"Kehadiran karbon dioksida",v:[{k:"A",l:"A: air (ada CO₂)",ok:1,s:0},{k:"B",l:"B: natrium hidroksida (tiada CO₂)",ok:0,s:1}],
 malar:["Jenis tumbuhan","Keamatan cahaya","Tempoh pendedahan"],radasX:["Kelalang kon","Larutan natrium hidroksida"],sedia:"Masukkan sehelai daun ke dalam kelalang A berisi air dan kelalang B berisi larutan natrium hidroksida yang menyerap karbon dioksida.",
 scene:(v,t)=>`<circle cx="40" cy="40" r="18" fill="#ffd23f"/><path d="M80 80h50v40l30 80H50l30-80z" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="3"/><path d="M58 180h94l8 20H50z" fill="${v.s?"#c8a8ff":"#7cc4ff"}" opacity=".7"/>${T(105,70,v.s?"NaOH serap CO₂":"air",{s:11,c:"#ffc83d"})}${T(105,228,"kelalang "+v.k,{s:11})}`,
 tafsir:["Daun dalam kelalang A bertukar biru tua, daun dalam kelalang B kekal perang.","Kedua-dua daun bertukar biru tua.","Daun dalam kelalang B sahaja bertukar biru tua."],
 kesimpulan:["Karbon dioksida diperlukan untuk fotosintesis.","Natrium hidroksida diperlukan untuk fotosintesis.","Karbon dioksida tidak diperlukan."],
 sebab:"Karbon dioksida ialah bahan mentah fotosintesis. Larutan natrium hidroksida menyerap karbon dioksida dalam kelalang B, jadi daun itu tidak dapat membuat glukosa dan kanji.",
 harian:"Sesetengah rumah hijau menambah karbon dioksida ke udara supaya tanaman tumbuh lebih cepat."});
foto("fotoAir",{t:"Air untuk Fotosintesis",cerita:"Musim kemarau di kampung membuatkan sawah kering dan pokok padi kekuningan. Adakah <b>air</b> juga diperlukan untuk tumbuhan membuat makanan?",
 tujuan:"Mengkaji keperluan air untuk fotosintesis.",situasi:"Tumbuhan yang tidak disiram menjadi layu dan kurang subur.",
 masalah:["Adakah air diperlukan untuk fotosintesis?","Adakah air membuat pasu berat?","Berapa liter air dalam baldi?"],
 hipotesis:["Air diperlukan untuk fotosintesis.","Tumbuhan membuat lebih banyak kanji tanpa air.","Air hanya untuk membersihkan daun."],
 mvn:"Bekalan air",v:[{k:"A",l:"A: disiram",ok:1,s:0},{k:"B",l:"B: tidak disiram",ok:0,s:1}],
 malar:["Jenis tumbuhan","Keamatan cahaya","Tempoh pendedahan"],radasX:["Penyiram air"],sedia:"Siram pasu A setiap hari dan biarkan pasu B tanpa air selama beberapa hari.",
 scene:(v,t)=>`<circle cx="40" cy="40" r="18" fill="#ffd23f"/>${pasu(110,v.s?"B: tiada air":"A: disiram",v.s?"":`<path d="M60 80q10 10 20 0" stroke="#7cc4ff" stroke-width="3" fill="none"/>${[0,1,2].map(i=>`<circle cx="${70+i*8}" cy="${100+i*12}" r="3" fill="#7cc4ff"/>`).join("")}`)}`,
 tafsir:["Daun tumbuhan yang disiram bertukar biru tua, daun tumbuhan tanpa air kekal perang.","Kedua-dua daun bertukar biru tua.","Kedua-dua daun kekal perang."],
 kesimpulan:["Air diperlukan untuk fotosintesis.","Tumbuhan tidak memerlukan air.","Air menghalang fotosintesis."],
 sebab:"Air diserap oleh akar dan dibawa ke daun. Dalam kloroplas, air bersama karbon dioksida ditukar kepada glukosa menggunakan tenaga cahaya. Tanpa air, fotosintesis terhenti.",
 harian:"Petani membina sistem pengairan supaya tanaman mendapat air yang cukup, terutama semasa musim kemarau."});

/* ---------- Bab 3 · Homeostasis (Eksperimen wajib 3) ---------- */
EKS.nadi={t:"Aktiviti dan Kadar Denyutan Nadi",tahap:"Tingkatan 1",c:"#ff6f8f",
 cerita:"Selepas berlari 100 meter semasa sukan sekolah, Ain rasa jantungnya berdegup sangat laju dan badannya berpeluh. Kenapa badan bertindak begitu?",
 tujuan:"Mengkaji kesan aktiviti cergas terhadap kadar denyutan nadi.",
 situasi:"Jantung berdegup lebih laju selepas melakukan aktiviti cergas.",
 masalah:["Bagaimanakah aktiviti cergas mempengaruhi kadar denyutan nadi?","Mengapakah kasut sukan berwarna putih?","Berapakah jarak padang sekolah?"],
 hipotesis:["Semakin cergas aktiviti, semakin tinggi kadar denyutan nadi.","Semakin cergas aktiviti, semakin rendah kadar denyutan nadi.","Aktiviti tidak mempengaruhi denyutan nadi."],
 mv:{n:"Jenis aktiviti (2 minit)",v:[{k:"r",l:"Rehat",b:72},{k:"j",l:"Berjalan",b:92},{k:"l",l:"Berlari setempat",b:128}]},
 rv:{n:"Kadar denyutan nadi",u:"denyutan/min",dp:0,tol:2,step:1},malar:["Murid yang sama","Tempoh aktiviti (2 minit)","Cara mengira nadi"],
 radas:["Jam randik","Pengesan nadi digital","Buku catatan"],bukan:["Termometer makmal","Bikar","Magnet"],
 prosedur:["Duduk dan rehat selama 2 minit, kemudian ukur kadar denyutan nadi.","Berjalan selama 2 minit, kemudian ukur kadar denyutan nadi dengan segera.","Rehat sehingga nadi kembali normal.","Berlari setempat selama 2 minit, kemudian ukur kadar denyutan nadi.","Rekod semua bacaan dalam jadual."],
 arahan:"Pilih aktiviti, tekan MULA untuk melakukannya selama 2 minit, kemudian baca pengesan nadi.",
 hasil:v=>Math.round(nz(v.b,2)),graf:"palang",alat:{k:"digital",label:"PENGESAN NADI",unit:"denyutan/min"},masa:3000,
 lukis(el,v,t){const sp=v.k==="r"?0:v.k==="j"?1:2,ph=(t*(4+sp*6))%1,leg=Math.sin(ph*2*Math.PI)*(sp?18:0),beat=1+0.15*Math.max(0,Math.sin(t*(10+sp*12)*Math.PI));
  el.innerHTML=SV(`<g transform="translate(120 40)"><circle cx="0" cy="20" r="16" fill="#ffc8a0"/><path d="M0 36v70" stroke="#3d8bff" stroke-width="12" stroke-linecap="round"/><path d="M0 106l${leg} 60M0 106l${-leg} 60" stroke="#1b2140" stroke-width="10" stroke-linecap="round"/><path d="M0 56l${sp?-20:-14} 36M0 56l${sp?20:14} 36" stroke="#ffc8a0" stroke-width="8" stroke-linecap="round"/>${sp>1&&t>.4?`<circle cx="18" cy="6" r="3" fill="#7cc4ff"/><circle cx="-16" cy="12" r="3" fill="#7cc4ff"/>`:""}</g>
  <g transform="translate(290 110) scale(${beat})"><path d="M0 34c-30-20-45-40-30-58 10-12 25-8 30 4 5-12 20-16 30-4 15 18 0 38-30 58z" fill="#ff4f6d" stroke="#fff" stroke-width="3"/></g>${T(290,205,v.l,{s:13,c:"#ffc83d"})}${T(120,228,t>0&&t<1?"masa: "+Math.round(t*120)+" s":"",{s:11})}`)},
 tafsir:["Kadar denyutan nadi paling rendah semasa rehat dan paling tinggi selepas berlari.","Kadar denyutan nadi paling tinggi semasa rehat.","Kadar denyutan nadi sama bagi semua aktiviti."],
 kesimpulan:["Aktiviti cergas meningkatkan kadar denyutan nadi.","Aktiviti cergas menurunkan kadar denyutan nadi.","Berjalan menghentikan jantung."],
 sebab:"Semasa aktiviti cergas, otot memerlukan lebih banyak oksigen dan glukosa untuk respirasi sel. Jantung berdegup lebih laju untuk mengepam lebih banyak darah. Badan juga berpeluh untuk membuang haba berlebihan. Ini ialah homeostasis: badan mengekalkan keadaan dalaman yang stabil.",
 harian:"Jurulatih sukan menggunakan kadar denyutan nadi untuk mengukur kecergasan atlet. Nadi yang cepat kembali normal selepas bersenam menandakan badan yang cergas."};

/* ---------- Bab 4 · Pencambahan biji benih (Eksperimen wajib 4) ---------- */
EKS.cambah={t:"Syarat Pencambahan Biji Benih",tahap:"Tingkatan 1",c:"#3fa86a",
 cerita:"Saif menanam biji kacang hijau dalam empat bekas. Ada yang bercambah, ada yang tidak langsung. Apakah sebenarnya yang diperlukan oleh biji benih untuk bercambah?",
 tujuan:"Menentukan syarat-syarat yang diperlukan untuk pencambahan biji benih.",
 situasi:"Biji kacang hijau dalam bekas berbeza bercambah secara berbeza.",
 masalah:["Apakah syarat yang diperlukan untuk biji benih bercambah?","Mengapakah kacang hijau berwarna hijau?","Berapakah harga sebungkus kacang hijau?"],
 hipotesis:["Biji benih memerlukan air, udara dan suhu yang sesuai untuk bercambah.","Biji benih bercambah dalam apa jua keadaan.","Biji benih hanya memerlukan cahaya untuk bercambah."],
 mv:{n:"Keadaan tabung uji",v:[{k:"A",l:"A: air + udara + suhu bilik",s:0},{k:"B",l:"B: tiada air",s:1},{k:"C",l:"C: tiada udara",s:2},{k:"D",l:"D: suhu rendah (peti sejuk)",s:3}]},
 rv:{n:"Keadaan biji benih selepas 3 hari",pilih:["Bercambah","Tidak bercambah"],soal:"Selepas 3 hari, adakah biji benih bercambah?"},
 malar:["Jenis dan bilangan biji benih","Tempoh eksperimen (3 hari)","Saiz tabung uji"],
 radas:["Biji kacang hijau","4 tabung uji","Kapas","Air suling","Air suling yang telah dididihkan","Minyak masak","Peti sejuk"],bukan:["Magnet","Neraca spring","Cermin satah"],
 prosedur:["Letakkan kapas dan 5 biji kacang hijau dalam setiap tabung uji.","A: basahkan kapas dan biarkan pada suhu bilik.","B: biarkan kapas kering. C: tenggelamkan biji dalam air didih dan tutup dengan minyak.","D: basahkan kapas dan simpan dalam peti sejuk.","Perhatikan biji benih selepas 3 hari."],
 arahan:"Pilih tabung uji, tekan MULA untuk mempercepatkan masa 3 hari, kemudian rekod pemerhatian.",
 hasil:v=>v.s===0?"Bercambah":"Tidak bercambah",masa:3000,
 lukis(el,v,t){const g=v.s===0?t:0,day=t>0?Math.min(3,1+Math.floor(t*3)):0;
  const isi=v.s===1?`<rect x="172" y="150" width="56" height="40" fill="#f2f2f2"/>`:v.s===2?`<rect x="172" y="80" width="56" height="110" fill="rgba(124,196,255,.5)"/><rect x="172" y="72" width="56" height="10" fill="#ffc83d"/>`:`<rect x="172" y="150" width="56" height="40" fill="#cfe7ff"/>`;
  el.innerHTML=SV(`${v.s===3?`<rect x="140" y="10" width="120" height="225" rx="8" fill="rgba(124,196,255,.12)" stroke="#7cc4ff" stroke-dasharray="6 4"/>${T(330,40,"peti sejuk 4 °C",{s:11,c:"#7cc4ff"})}`:""}<path d="M170 30v160a30 30 0 0 0 60 0V30" fill="rgba(255,255,255,.06)" stroke="#fff" stroke-width="3"/>${isi}
  ${[0,1,2].map(i=>`<g transform="translate(${185+i*15} ${v.s===2?140:146})"><ellipse rx="6" ry="4" fill="#5a8a3a"/>${g>.3?`<path d="M0 0q${4} ${-20*g} 0 ${-40*g}" stroke="#d8ffb0" stroke-width="2" fill="none"/><path d="M0 0q-3 8 0 ${14*g}" stroke="#f2e2b0" stroke-width="2" fill="none"/>`:""}</g>`).join("")}
  ${T(200,20,"Tabung "+v.k,{s:14,c:"#ffc83d"})}<g transform="translate(40 60)"><rect width="76" height="66" rx="8" fill="#fff"/><rect width="76" height="16" rx="6" fill="#3fa86a"/>${T(38,12,"HARI",{s:9})}<text x="38" y="55" fill="#0b1440" font-family="Nunito,sans-serif" font-weight="900" font-size="28" text-anchor="middle">${day}</text></g>`)},
 tafsir:["Hanya biji benih dalam tabung A bercambah.","Semua biji benih bercambah.","Biji benih dalam tabung D sahaja bercambah."],
 kesimpulan:["Biji benih memerlukan air, udara (oksigen) dan suhu yang sesuai untuk bercambah.","Biji benih memerlukan suhu rendah untuk bercambah.","Biji benih tidak memerlukan air untuk bercambah."],
 sebab:"Air mengaktifkan enzim dalam biji benih. Oksigen diperlukan untuk respirasi sel yang membekalkan tenaga untuk pertumbuhan. Suhu yang sesuai membolehkan enzim berfungsi dengan baik. Jika satu syarat tiada, biji benih tidak bercambah.",
 harian:"Petani merendam benih padi sebelum menyemai, dan tanah digemburkan supaya ada udara untuk benih."};

/* ---------- Bab 5 · Resapan (Eksperimen wajib 5) ---------- */
EKS.resapan={t:"Resapan dalam Pepejal dan Cecair",tahap:"Tingkatan 1",c:"#3d8bff",
 cerita:"Bila Ain menitiskan pewarna ke dalam air, warnanya merebak dengan cepat. Tetapi kalau pewarna diletak di atas agar-agar, ia merebak sangat perlahan. Kenapa keadaan jirim mempengaruhi resapan?",
 tujuan:"Membandingkan kadar resapan kuprum(II) sulfat dalam pepejal dan cecair.",
 situasi:"Pewarna merebak lebih cepat dalam air berbanding dalam agar-agar.",
 masalah:["Bagaimanakah keadaan jirim mempengaruhi kadar resapan?","Mengapakah kuprum(II) sulfat berwarna biru?","Berapakah berat agar-agar?"],
 hipotesis:["Kadar resapan dalam cecair lebih tinggi daripada dalam pepejal.","Kadar resapan dalam pepejal lebih tinggi daripada dalam cecair.","Keadaan jirim tidak mempengaruhi resapan."],
 mv:{n:"Keadaan jirim medium",v:[{k:"p",l:"Pepejal (gel agar)",d:0.5},{k:"c",l:"Cecair (air)",d:4.0}]},
 rv:{n:"Jarak warna biru merebak selepas 30 minit",u:"cm",dp:1,tol:0.3,step:0.5},malar:["Saiz hablur kuprum(II) sulfat","Tempoh pemerhatian","Suhu bilik"],
 radas:["Hablur kuprum(II) sulfat","Tabung didih","Gel agar","Air suling","Pembaris","Forseps"],bukan:["Magnet","Termometer klinik","Cermin satah"],
 prosedur:["Isi tabung didih P dengan gel agar dan tabung didih C dengan air suling.","Masukkan satu hablur kuprum(II) sulfat yang sama saiz ke dalam setiap tabung dengan forseps.","Biarkan tanpa digoncang selama 30 minit.","Ukur jarak warna biru merebak dari hablur dengan pembaris.","Rekod keputusan dalam jadual."],
 arahan:"Pilih medium, tekan MULA untuk mempercepatkan 30 minit, kemudian baca jarak warna biru pada pembaris.",
 hasil:v=>v.d,graf:"palang",alat:{k:"pembaris",max:6,live:(t,v)=>t<.95?0:v},masa:3000,
 lukis(el,v,t){const r=v.d*t*22;el.innerHTML=SV(`<path d="M170 20v170a30 30 0 0 0 60 0V20" fill="${v.k==="p"?"rgba(240,230,190,.35)":"rgba(124,196,255,.18)"}" stroke="#fff" stroke-width="3"/>
  <defs><radialGradient id="rg${v.k}"><stop offset="0" stop-color="#1e5bff" stop-opacity=".95"/><stop offset="1" stop-color="#1e5bff" stop-opacity="0"/></radialGradient></defs>
  <clipPath id="cp${v.k}"><path d="M172 20v170a28 28 0 0 0 56 0V20z"/></clipPath><g clip-path="url(#cp${v.k})"><ellipse cx="200" cy="185" rx="${Math.min(28,8+r)}" ry="${6+r*1.4}" fill="url(#rg${v.k})"/></g><rect x="194" y="180" width="12" height="10" fill="#1e5bff"/>${T(200,14,v.l,{s:13,c:"#ffc83d"})}${T(320,120,Math.round(t*30)+" minit",{s:16})}`)},
 tafsir:["Warna biru merebak lebih jauh dalam air berbanding dalam gel agar.","Warna biru merebak lebih jauh dalam gel agar.","Warna biru merebak sama jauh dalam kedua-dua medium."],
 kesimpulan:["Kadar resapan lebih tinggi dalam cecair berbanding dalam pepejal.","Kadar resapan lebih tinggi dalam pepejal.","Resapan tidak berlaku dalam pepejal sama sekali."],
 sebab:"Resapan berlaku kerana zarah bergerak secara rawak dari kawasan berkepekatan tinggi ke kawasan berkepekatan rendah. Zarah dalam cecair lebih berjauhan dan bergerak lebih bebas berbanding zarah dalam pepejal, jadi zarah kuprum(II) sulfat lebih mudah meresap dalam air.",
 harian:"Bau minyak wangi merebak ke seluruh bilik melalui resapan dalam gas, yang lebih cepat lagi daripada dalam cecair."};

/* ---------- Bab 5 · Takat lebur naftalena (Eksperimen wajib 6) ---------- */
const NAF=[[0,60],[2,70],[4,78],[6,80],[8,80],[10,80],[12,88]];
EKS.naftalena={t:"Suhu Semasa Naftalena Melebur",tahap:"Tingkatan 1",c:"#ff9a3d",
 cerita:"Ais yang dipanaskan berubah menjadi air, tetapi termometer menunjukkan suhunya kekal 0 °C untuk seketika walaupun dipanaskan terus. Adakah perkara yang sama berlaku pada pepejal lain seperti <b>naftalena</b> (ubat gegat)?",
 tujuan:"Mengkaji perubahan suhu naftalena semasa dipanaskan dan melebur.",
 situasi:"Suhu bahan yang sedang melebur kelihatan tidak berubah untuk seketika.",
 masalah:["Bagaimanakah suhu naftalena berubah semasa ia melebur?","Mengapakah naftalena berbau?","Berapakah harga sebungkus ubat gegat?"],
 hipotesis:["Suhu naftalena kekal malar semasa ia melebur.","Suhu naftalena menurun semasa ia melebur.","Naftalena tidak boleh melebur."],
 mv:{n:"Masa pemanasan (minit)",v:NAF.map(([m])=>({k:String(m),l:m+" min",m}))},
 rv:{n:"Suhu naftalena",u:"°C",dp:0,tol:1,step:1},malar:["Jisim naftalena","Kadar pemanasan (kukus air)","Termometer yang sama"],
 radas:["Naftalena","Tabung didih","Termometer","Bikar berisi air","Penunu Bunsen","Kasa dawai dan tungku kaki tiga","Jam randik"],bukan:["Magnet","Neraca spring","Cermin satah"],
 prosedur:["Isi tabung didih dengan naftalena dan masukkan termometer.","Letakkan tabung didih dalam bikar berisi air (kukus air).","Panaskan bikar dengan penunu Bunsen dan mulakan jam randik.","Baca suhu naftalena setiap 2 minit sambil mengacau perlahan.","Plot graf suhu melawan masa."],
 arahan:"Pilih masa, tekan MULA untuk memanaskan sehingga minit itu, kemudian baca termometer. Mulakan dari 0 minit.",
 hasil:v=>NAF.find(x=>x[0]===v.m)[1],graf:"garis",alat:{k:"termometer",min:50,max:100,step:5,live:(t,v)=>lerp(50,v,t)},masa:2200,
 lukis(el,v,t){const T0=NAF.find(x=>x[0]===v.m)[1],cur=lerp(55,T0,t),melt=cur>=80?Math.min(1,(v.m-6+2*t)/6):0,solid=v.m<6?1:v.m>=12?0:1-melt;
  el.innerHTML=SV(`<path d="M110 120h180v90a10 10 0 0 1-10 10H120a10 10 0 0 1-10-10z" fill="rgba(124,196,255,.3)" stroke="#fff" stroke-width="3"/><path d="M180 40v150a20 20 0 0 0 40 0V40" fill="rgba(255,255,255,.08)" stroke="#fff" stroke-width="3"/>
  <rect x="182" y="150" width="36" height="${50*solid}" fill="#f2f2f2"/><rect x="182" y="${150+50*solid}" width="36" height="${50*(1-solid)+8}" fill="rgba(255,240,200,.6)"/><rect x="196" y="20" width="8" height="170" rx="4" fill="#ff4f6d" opacity=".8"/>
  ${[0,1,2,3].map(i=>`<circle cx="${130+i*45}" cy="${200-((t*200+i*17)%60)}" r="3" fill="#d8ecff"/>`).join("")}<path d="M180 232q20-30 40 0" fill="#3d8bff"/><path d="M190 232q10-16 20 0" fill="#ffb800"/>${T(330,60,v.l,{s:16,c:"#ffc83d"})}${T(330,85,solid>0.95?"pepejal":solid<0.05?"cecair":"melebur",{s:12})}`)},
 tafsir:["Suhu meningkat, kemudian kekal pada 80 °C untuk beberapa minit, kemudian meningkat semula.","Suhu meningkat secara berterusan tanpa berhenti.","Suhu menurun semasa dipanaskan."],
 kesimpulan:["Suhu naftalena kekal malar pada takat leburnya, 80 °C, semasa ia melebur.","Naftalena tidak mempunyai takat lebur.","Takat lebur naftalena ialah 60 °C."],
 sebab:"Semasa melebur, tenaga haba yang diserap digunakan untuk mengatasi daya tarikan antara zarah naftalena, bukan untuk menaikkan suhu. Sebab itu suhu kekal malar pada takat lebur (80 °C) sehingga semua pepejal menjadi cecair.",
 harian:"Ais di dalam air minuman memastikan minuman kekal sejuk hampir 0 °C sehingga semua ais cair, kerana suhu kekal malar semasa peleburan."};

/* ---------- Bab 6 · Logam dan bukan logam ---------- */
EKS.logam={t:"Logam dan Kekonduksian Elektrik",tahap:"Tingkatan 1",c:"#ffc83d",
 cerita:"Wayar elektrik di rumah dibuat daripada kuprum. Kenapa tidak dibuat daripada sulfur atau karbon? Mari uji unsur mana yang mengalirkan elektrik.",
 tujuan:"Membezakan logam dengan bukan logam berdasarkan kekonduksian elektrik.",
 situasi:"Sesetengah unsur digunakan sebagai wayar elektrik, sesetengah tidak.",
 masalah:["Adakah semua unsur boleh mengalirkan elektrik?","Mengapakah kuprum berwarna perang kemerahan?","Berapakah jisim sulfur?"],
 hipotesis:["Logam mengkonduksikan elektrik, bukan logam tidak.","Bukan logam mengkonduksikan elektrik lebih baik daripada logam.","Semua unsur tidak mengkonduksikan elektrik."],
 mv:{n:"Unsur yang diuji",v:[{k:"Cu",l:"Kuprum",m:1},{k:"Zn",l:"Zink",m:1},{k:"Mg",l:"Magnesium",m:1},{k:"S",l:"Sulfur",m:0}]},
 rv:{n:"Keadaan mentol",pilih:["Mentol menyala","Mentol tidak menyala"],soal:"Apabila unsur disambung dalam litar, bagaimanakah keadaan mentol?"},
 malar:["Bilangan sel kering","Jenis mentol","Panjang wayar penyambung"],
 radas:["Sel kering","Mentol dan pemegang","Wayar penyambung","Klip buaya","Suis","Sampel unsur"],bukan:["Termometer","Bikar","Neraca spring"],
 prosedur:["Sediakan litar dengan sel kering, mentol, suis dan dua klip buaya.","Sepitkan sampel kuprum di antara dua klip buaya.","Hidupkan suis dan perhatikan mentol.","Ulang dengan zink, magnesium dan sulfur.","Rekod pemerhatian dalam jadual."],
 arahan:"Pilih unsur, tekan MULA untuk menghidupkan suis, kemudian rekod keadaan mentol.",
 hasil:v=>v.m?"Mentol menyala":"Mentol tidak menyala",masa:1600,
 lukis(el,v,t){const on=t>.4&&v.m,col={Cu:"#c87533",Zn:"#b8c2cc",Mg:"#d8dde4",S:"#e6d23a"}[v.k];
  el.innerHTML=SV(`<path d="M60 180V60h280v120" stroke="${on?"#ffd23f":"#9aa8d8"}" stroke-width="4" fill="none"/><path d="M60 180h110M230 180h110" stroke="${on?"#ffd23f":"#9aa8d8"}" stroke-width="4"/>
  <rect x="40" y="100" width="40" height="70" rx="5" fill="#2b3a7a" stroke="#fff"/>${T(60,140,"sel",{s:11})}<rect x="170" y="168" width="60" height="24" rx="4" fill="${col}" stroke="#fff" stroke-width="2"/>${T(200,215,v.l,{s:13,c:"#ffc83d"})}
  <circle cx="200" cy="60" r="${on?34:22}" fill="${on?"rgba(255,210,63,.35)":"transparent"}"/><circle cx="200" cy="60" r="18" fill="${on?"#fff4b0":"#3a4166"}" stroke="#fff" stroke-width="2"/>${T(290,40,t>.4?"suis HIDUP":"suis MATI",{s:12})}`)},
 tafsir:["Mentol menyala bagi kuprum, zink dan magnesium, tetapi tidak menyala bagi sulfur.","Mentol menyala bagi semua unsur.","Mentol menyala bagi sulfur sahaja."],
 kesimpulan:["Logam ialah konduktor elektrik, manakala bukan logam seperti sulfur ialah penebat.","Bukan logam ialah konduktor elektrik yang baik.","Semua unsur ialah konduktor."],
 sebab:"Logam mempunyai elektron yang bebas bergerak, jadi arus elektrik boleh mengalir melaluinya. Bukan logam seperti sulfur tidak mempunyai elektron bebas, jadi ia tidak mengkonduksikan elektrik.",
 harian:"Wayar elektrik dibuat daripada kuprum (logam) dan dibalut plastik (bukan logam) supaya selamat dipegang."};

/* ---------- Bab 8 · Pantulan (Eksperimen wajib 7) dan pembiasan (Eksperimen wajib 8) ---------- */
const protraktor=(cx,cy,r)=>{let g=`<path d="M${cx-r} ${cy}a${r} ${r} 0 0 1 ${2*r} 0z" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.5)"/>`;for(let a=0;a<=180;a+=5){const big=a%10===0,ra=(180-a)*RAD,x1=cx+r*Math.cos(ra),y1=cy-r*Math.sin(ra),l=big?12:6,x2=cx+(r-l)*Math.cos(ra),y2=cy-(r-l)*Math.sin(ra);g+=`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#fff" stroke-width="${big?1.6:.8}"/>`;if(a%30===0&&a!==90){const d=Math.abs(90-a),xt=cx+(r-24)*Math.cos(ra),yt=cy-(r-24)*Math.sin(ra);g+=T(xt,yt+4,d+"°",{s:9,c:"#d8ecff"})}}return g};
EKS.pantulan={t:"Hukum Pantulan Cahaya",tahap:"Tingkatan 1",c:"#ffd23f",
 cerita:"Saif memantulkan cahaya lampu suluh ke dinding menggunakan cermin. Bila dia mengubah sudut lampu suluh, tompok cahaya di dinding juga berubah tempat. Adakah ada peraturan tetap tentang arah pantulan?",
 tujuan:"Mengkaji hubungan antara sudut tuju dengan sudut pantulan pada cermin satah.",
 situasi:"Arah cahaya yang dipantulkan berubah apabila arah cahaya tuju berubah.",
 masalah:["Apakah hubungan antara sudut tuju dengan sudut pantulan?","Mengapakah cermin berkilat?","Berapakah berat cermin satah?"],
 hipotesis:["Sudut pantulan sama dengan sudut tuju.","Sudut pantulan sentiasa 90°.","Sudut pantulan dua kali ganda sudut tuju."],
 mv:{n:"Sudut tuju",v:[20,30,45,60].map(a=>({k:String(a),l:a+"°",a}))},
 rv:{n:"Sudut pantulan",u:"°",dp:0,tol:2,step:1},malar:["Cermin satah yang sama","Kotak sinar yang sama","Kedudukan cermin pada garis normal"],
 radas:["Cermin satah","Kotak sinar","Protraktor","Kertas putih","Pensel dan pembaris"],bukan:["Termometer","Bikar","Neraca spring"],
 prosedur:["Lukis garis normal tegak lurus dengan cermin pada kertas putih.","Lukis sinar tuju pada sudut 20° dari garis normal.","Halakan sinar dari kotak sinar mengikut garisan sinar tuju.","Tandakan sinar pantulan dan ukur sudut pantulan dengan protraktor.","Ulang dengan sudut tuju 30°, 45° dan 60°."],
 arahan:"Pilih sudut tuju, tekan MULA untuk menyalakan kotak sinar, kemudian baca sudut pantulan pada protraktor (diukur dari garis normal).",
 hasil:v=>v.a,graf:"garis",masa:1800,
 lukis(el,v,t){const cx=200,cy=200,L=150,ia=v.a*RAD,on=Math.min(1,t/.5),r2=t>.5?(t-.5)/.5:0,sx=cx-L*Math.sin(ia),sy=cy-L*Math.cos(ia),ex=cx+L*Math.sin(ia)*r2,ey=cy-L*Math.cos(ia)*r2;
  el.innerHTML=SV(`<rect x="30" y="200" width="340" height="10" fill="#bfe8ff"/>${T(360,226,"cermin",{s:10})}${protraktor(cx,cy,110)}<path d="M200 200V40" stroke="#fff" stroke-dasharray="5 4"/>${T(200,34,"normal",{s:10})}
  <path d="M${sx} ${sy}L${lerp(sx,cx,on)} ${lerp(sy,cy,on)}" stroke="#ffd23f" stroke-width="4"/>${r2>0?`<path d="M${cx} ${cy}L${ex} ${ey}" stroke="#ff9a3d" stroke-width="4"/>`:""}${T(sx-6,sy-8,"sinar tuju",{s:10,c:"#ffd23f"})}${r2>.9?T(ex+8,ey-8,"sinar pantulan",{s:10,c:"#ff9a3d"}):""}`)},
 tafsir:["Sudut pantulan sentiasa sama dengan sudut tuju.","Sudut pantulan sentiasa lebih besar daripada sudut tuju.","Sudut pantulan berkurang apabila sudut tuju bertambah."],
 kesimpulan:["Sudut tuju sama dengan sudut pantulan (Hukum Pantulan).","Cermin menyerap cahaya.","Sudut pantulan tidak bergantung kepada sudut tuju."],
 sebab:"Mengikut Hukum Pantulan, sinar tuju, sinar pantulan dan garis normal terletak pada satah yang sama, dan sudut tuju sama dengan sudut pantulan. Sudut diukur dari garis normal, bukan dari permukaan cermin.",
 harian:"Periskop, cermin sisi kereta dan cermin di selekoh tajam semuanya direka berdasarkan Hukum Pantulan."};
const BIAS=a=>Math.round(Math.asin(Math.sin(a*RAD)/1.5)/RAD);
EKS.biasan={t:"Pembiasan Cahaya dalam Blok Kaca",tahap:"Tingkatan 1",c:"#7cc4ff",
 cerita:"Straw di dalam gelas air kelihatan 'bengkok'. Ini kerana cahaya membengkok apabila bergerak dari udara ke air atau kaca. Berapa banyak cahaya membengkok?",
 tujuan:"Mengkaji hubungan antara sudut tuju dengan sudut biasan apabila cahaya bergerak dari udara ke blok kaca.",
 situasi:"Cahaya kelihatan membengkok apabila memasuki kaca.",
 masalah:["Apakah hubungan antara sudut tuju dengan sudut biasan apabila cahaya masuk ke dalam kaca?","Mengapakah kaca lut sinar?","Berapakah tebal blok kaca?"],
 hipotesis:["Semakin besar sudut tuju, semakin besar sudut biasan.","Sudut biasan sentiasa sama dengan sudut tuju.","Sudut biasan berkurang apabila sudut tuju bertambah."],
 mv:{n:"Sudut tuju",v:[20,30,45,60].map(a=>({k:String(a),l:a+"°",a}))},
 rv:{n:"Sudut biasan",u:"°",dp:0,tol:2,step:1},malar:["Blok kaca yang sama","Kotak sinar yang sama","Kedudukan blok kaca"],
 radas:["Blok kaca segi empat tepat","Kotak sinar","Protraktor","Kertas putih","Pensel dan pembaris"],bukan:["Termometer","Magnet","Neraca spring"],
 prosedur:["Letakkan blok kaca di atas kertas putih dan surih garisnya.","Lukis garis normal pada permukaan blok kaca.","Halakan sinar dari kotak sinar pada sudut tuju 20°.","Tandakan sinar dalam blok kaca dan ukur sudut biasan dengan protraktor.","Ulang dengan sudut tuju 30°, 45° dan 60°."],
 arahan:"Pilih sudut tuju, tekan MULA, kemudian baca sudut biasan dalam kaca pada protraktor (diukur dari garis normal).",
 hasil:v=>BIAS(v.a),graf:"garis",masa:1800,
 lukis(el,v,t){const cx=200,cy=110,ia=v.a*RAD,ra=BIAS(v.a)*RAD,on=Math.min(1,t/.5),r2=t>.5?(t-.5)/.5:0,sx=cx-120*Math.sin(ia),sy=cy-120*Math.cos(ia),ex=cx+110*Math.tan(ra)*r2,ey=cy+110*r2;
  let pr=`<path d="M${cx-100} ${cy}a100 100 0 0 0 200 0z" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.5)"/>`;for(let a=0;a<=180;a+=5){const big=a%10===0,an=a*RAD,x1=cx+100*Math.cos(an),y1=cy+100*Math.sin(an),l=big?12:6;pr+=`<path d="M${x1} ${y1}L${cx+(100-l)*Math.cos(an)} ${cy+(100-l)*Math.sin(an)}" stroke="#fff" stroke-width="${big?1.6:.8}"/>`;if(a%30===0&&a!==90)pr+=T(cx+76*Math.cos(an),cy+76*Math.sin(an)+4,Math.abs(90-a)+"°",{s:9,c:"#d8ecff"})}
  el.innerHTML=SV(`<rect x="60" y="110" width="280" height="125" fill="rgba(124,196,255,.22)" stroke="#bfe8ff" stroke-width="2"/>${T(320,228,"blok kaca",{s:10})}${T(330,100,"udara",{s:10})}${pr}<path d="M200 10V235" stroke="#fff" stroke-dasharray="5 4"/>
  <path d="M${sx} ${sy}L${lerp(sx,cx,on)} ${lerp(sy,cy,on)}" stroke="#ffd23f" stroke-width="4"/>${r2>0?`<path d="M${cx} ${cy}L${ex} ${ey}" stroke="#ff9a3d" stroke-width="4"/>`:""}${T(sx,sy-6,"sinar tuju",{s:10,c:"#ffd23f"})}`)},
 tafsir:["Sudut biasan bertambah apabila sudut tuju bertambah, tetapi sentiasa lebih kecil daripada sudut tuju.","Sudut biasan sama dengan sudut tuju.","Sudut biasan lebih besar daripada sudut tuju."],
 kesimpulan:["Apabila cahaya masuk dari udara ke kaca, ia membengkok mendekati normal; sudut biasan lebih kecil daripada sudut tuju.","Cahaya tidak membengkok dalam kaca.","Cahaya membengkok menjauhi normal apabila masuk ke kaca."],
 sebab:"Cahaya bergerak lebih perlahan dalam kaca berbanding dalam udara. Perubahan laju ini menyebabkan cahaya membengkok mendekati garis normal apabila memasuki medium yang lebih tumpat secara optik. Ini dipanggil pembiasan.",
 harian:"Kanta cermin mata, kamera dan mikroskop menggunakan pembiasan untuk menumpukan cahaya. Kolam renang juga kelihatan lebih cetek daripada sebenarnya kerana pembiasan."};
})();
