/*
  MADRASATI ARABIC
  EDIT MATERI: ubah data pada const lessons di bawah sesuai buku Bahasa Arab MI kelas VI semester 2.
  Untuk menambah bab, salin satu objek lesson dan ubah id, title, subtitle, vocab, reading, dialogue, writingPrompt, dan quiz.
*/
const lessons = [
  {
    id: 1,
    title: "Bab 1 · Materi Contoh",
    arabic: "الدَّرْسُ الْأَوَّلُ",
    subtitle: "Ganti dengan judul bab pertama dari buku yang digunakan.",
    description: "Contoh materi untuk menunjukkan cara kerja media. Silakan sesuaikan kosakata dan teks dengan buku ajar.",
    vocab: [
      {ar:"مَدْرَسَةٌ", id:"Sekolah"},
      {ar:"كِتَابٌ", id:"Buku"},
      {ar:"قَلَمٌ", id:"Pulpen"},
      {ar:"مُعَلِّمٌ", id:"Guru"}
    ],
    listening: "هٰذِهِ مَدْرَسَةٌ. هٰذَا كِتَابٌ. هٰذَا قَلَمٌ.",
    dialogue: [{who:"أَحْمَدُ",say:"مَاذَا هٰذَا؟"},{who:"عَلِيٌّ",say:"هٰذَا كِتَابٌ."}],
    reading: "هٰذِهِ مَدْرَسَةٌ. فِي الْمَدْرَسَةِ فَصْلٌ. فِي الْفَصْلِ كِتَابٌ وَقَلَمٌ. الْمُعَلِّمُ يُعَلِّمُ الطُّلَّابَ.",
    writingPrompt: "Tulislah bahasa Arab untuk kata: buku.",
    writingAnswer: "كِتَابٌ",
    quiz: [
      {q:"Apa arti kata كِتَابٌ?", options:["Buku","Sekolah","Guru"], answer:0, explain:"كِتَابٌ artinya buku."},
      {q:"Apa arti kata مَدْرَسَةٌ?", options:["Pulpen","Sekolah","Rumah"], answer:1, explain:"مَدْرَسَةٌ artinya sekolah."},
      {q:"Arti مُعَلِّمٌ adalah ...", options:["Siswa","Buku","Guru"], answer:2, explain:"مُعَلِّمٌ artinya guru."}
    ]
  },
  {
    id: 2,
    title: "Bab 2 · Materi Contoh",
    arabic: "الدَّرْسُ الثَّانِي",
    subtitle: "Ganti dengan judul bab kedua dari buku yang digunakan.",
    description: "Bab kedua juga memiliki materi, latihan empat maharah, dan evaluasi mandiri.",
    vocab: [
      {ar:"بَيْتٌ", id:"Rumah"},
      {ar:"غُرْفَةٌ", id:"Kamar"},
      {ar:"بَابٌ", id:"Pintu"},
      {ar:"نَافِذَةٌ", id:"Jendela"}
    ],
    listening: "هٰذَا بَيْتٌ. فِي الْبَيْتِ غُرْفَةٌ. لِلْغُرْفَةِ بَابٌ وَنَافِذَةٌ.",
    dialogue: [{who:"فَاطِمَةُ",say:"أَيْنَ تَسْكُنِينَ؟"},{who:"عَائِشَةُ",say:"أَسْكُنُ فِي الْبَيْتِ."}],
    reading: "هٰذَا بَيْتِي. بَيْتِي جَمِيلٌ. فِي بَيْتِي غُرْفَةٌ وَمَطْبَخٌ. فِي الْغُرْفَةِ نَافِذَةٌ وَبَابٌ.",
    writingPrompt: "Tulislah bahasa Arab untuk kata: rumah.",
    writingAnswer: "بَيْتٌ",
    quiz: [
      {q:"Apa arti بَيْتٌ?", options:["Rumah","Jendela","Pintu"], answer:0, explain:"بَيْتٌ artinya rumah."},
      {q:"Apa arti نَافِذَةٌ?", options:["Kamar","Jendela","Dapur"], answer:1, explain:"نَافِذَةٌ artinya jendela."},
      {q:"Arti بَابٌ adalah ...", options:["Meja","Kursi","Pintu"], answer:2, explain:"بَابٌ artinya pintu."}
    ]
  }
];

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let currentLesson = lessons[0];
let currentSkill = "materi";

function showPage(pageId){
  $$(".page").forEach(p=>p.classList.toggle("active",p.id===pageId));
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===pageId));
  $("#mainNav").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderLessons(){
  $("#lessonGrid").innerHTML = lessons.map(l=>`
    <article class="lesson-card">
      <div class="lesson-number">${String(l.id).padStart(2,"0")}</div>
      <div class="lesson-info"><div class="arabic">${l.arabic}</div><h3>${l.title}</h3><p>${l.subtitle}</p>
      <button class="action-btn" data-open-lesson="${l.id}">Buka materi →</button></div>
    </article>`).join("");
}
function openLesson(id){
  currentLesson=lessons.find(l=>l.id===Number(id))||lessons[0];
  $("#lessonHeader").innerHTML=`<span class="eyebrow">MATERI PEMBELAJARAN</span><div class="arabic">${currentLesson.arabic}</div><h1>${currentLesson.title}</h1><p>${currentLesson.subtitle}</p>`;
  showPage("lessonDetail");
  showSkill("materi");
}
function showSkill(skill){
  currentSkill=skill;
  $$(".tab").forEach(t=>t.classList.toggle("active",t.dataset.skill===skill));
  const l=currentLesson;
  let html="";
  if(skill==="materi"){
    html=`<span class="eyebrow">PENGENALAN MATERI</span><h2>${l.title}</h2><p>${l.description}</p><h3>مُفْرَدَاتٌ · Kosakata</h3><div class="vocab-list">${l.vocab.map(v=>`<div class="vocab"><span class="arabic">${v.ar}</span><span><small>${v.id}</small><br><button class="action-btn outline speak-text" data-text="${v.ar}">🔊 Dengarkan</button></span></div>`).join("")}</div><p>Pelajari kosakata, dengarkan pelafalannya, lalu lanjutkan ke empat keterampilan.</p>`;
  } else if(skill==="istima"){
    html=`<span class="eyebrow">مَهَارَةُ الِاسْتِمَاعِ</span><h2>Latihan menyimak (Istima')</h2><p>Dengarkan kalimat bahasa Arab berikut. Dengarkan beberapa kali, lalu jawab pertanyaan.</p><div class="audio-box"><div class="arabic">${l.listening}</div><button class="action-btn speak-text" data-text="${l.listening}">▶ Putar audio bahasa Arab</button><p class="small-note">Suara dibacakan oleh fitur text-to-speech pada perangkat/browser.</p></div><div class="question"><h3>Setelah menyimak, apa arti kata pertama yang disebutkan?</h3>${l.vocab.slice(0,3).map((v,i)=>`<label class="option"><input type="radio" name="listenQ" value="${i}"> ${v.id}</label>`).join("")}<button class="action-btn" id="checkListen">Periksa jawaban</button><div id="listenFeedback" class="feedback"></div></div>`;
  } else if(skill==="kalam"){
    html=`<span class="eyebrow">مَهَارَةُ الْكَلَامِ</span><h2>Latihan berbicara (Kalam)</h2><p>Dengarkan contoh dialog. Kemudian tirukan pengucapannya bersama teman.</p><div class="practice-box">${l.dialogue.map(d=>`<p><b>${d.who}</b> <span class="arabic">${d.say}</span> <button class="action-btn outline speak-text" data-text="${d.say}">🔊</button></p>`).join("")}</div><h3>Giliran kamu!</h3><p>Bacalah kalimat berikut dengan suara jelas:</p><div class="arabic">${l.vocab[0].ar}، ${l.vocab[1].ar}، ${l.vocab[2].ar}</div><button class="action-btn" id="recordBtn">🎙️ Mulai rekam suara</button><button class="action-btn outline" id="stopRecord" disabled>Hentikan rekaman</button><audio id="recordedAudio" controls class="recorded-audio" hidden></audio><p id="recordStatus" class="small-note">Rekaman hanya tersedia pada sesi browser ini dan tidak dikirim ke guru.</p>`;
  } else if(skill==="qiraah"){
    html=`<span class="eyebrow">مَهَارَةُ الْقِرَاءَةِ</span><h2>Latihan membaca (Qira'ah)</h2><p>Bacalah teks berikut dengan teliti. Perhatikan harakat dan makna setiap kalimat.</p><div class="reading">${l.reading}</div><button class="action-btn speak-text" data-text="${l.reading}">🔊 Dengarkan teks</button><div class="question"><h3>Aktivitas pemahaman</h3><p>Temukan dan sebutkan tiga kosakata yang kamu pahami dari bacaan.</p><input class="text-entry" id="readingAnswer" placeholder="Tuliskan tiga kosakata beserta artinya..."><p class="small-note">Diskusikan jawaban bersama guru atau teman.</p></div>`;
  } else if(skill==="kitabah"){
    html=`<span class="eyebrow">مَهَارَةُ الْكِتَابَةِ</span><h2>Latihan menulis (Kitabah)</h2><p>Perhatikan instruksi, lalu tuliskan jawaban menggunakan huruf Arab.</p><div class="practice-box"><h3>${l.writingPrompt}</h3><input class="text-entry arabic-input" id="writingAnswer" dir="rtl" placeholder="اُكْتُبْ هُنَا ..."><button class="action-btn" id="checkWriting">Periksa tulisan</button><div id="writingFeedback" class="feedback"></div></div><p class="small-note">Gunakan keyboard Arab pada laptop. Guru dapat memeriksa bentuk tulisan tangan siswa di buku latihan.</p>`;
  } else if(skill==="evaluasi"){
    html=`<span class="eyebrow">تَقْوِيمٌ · EVALUASI BAB</span><h2>Uji pemahamanmu!</h2><p>Jawablah semua pertanyaan. Nilai akan dihitung otomatis setelah tombol diperiksa.</p><form id="quizForm">${l.quiz.map((q,i)=>`<div class="question"><h3>${i+1}. ${q.q}</h3>${q.options.map((o,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("")}<div class="explain" id="explain${i}"></div></div>`).join("")}<button type="submit" class="action-btn">Periksa Jawaban</button></form><div id="quizResult" aria-live="polite"></div>`;
  }
  $("#skillContent").innerHTML=html;
}
function speak(text){
  if(!("speechSynthesis" in window)){alert("Browser ini belum mendukung pembacaan suara. Coba gunakan Google Chrome.");return;}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang="ar-SA";utterance.rate=.78;
  speechSynthesis.speak(utterance);
}
document.addEventListener("click",e=>{
  const page=e.target.closest("[data-page]");
  if(page){showPage(page.dataset.page);return;}
  const open=e.target.closest("[data-open-lesson]");
  if(open){openLesson(open.dataset.openLesson);return;}
  const tab=e.target.closest("[data-skill]");
  if(tab){showSkill(tab.dataset.skill);return;}
  const speaker=e.target.closest(".speak-text");
  if(speaker){speak(speaker.dataset.text);return;}
  if(e.target.id==="checkListen"){
    const chosen=$('input[name="listenQ"]:checked');
    $("#listenFeedback").textContent=chosen?(Number(chosen.value)===0?"Benar! Bagus sekali.":"Belum tepat. Coba dengarkan kembali."):"Pilih salah satu jawaban dahulu.";
    $("#listenFeedback").className="feedback "+(chosen&&Number(chosen.value)===0?"good":"bad");
  }
  if(e.target.id==="checkWriting"){
    const val=$("#writingAnswer").value.trim().replace(/\s+/g,"");
    const target=currentLesson.writingAnswer.replace(/\s+/g,"");
    $("#writingFeedback").textContent=val===target?"Tepat! Tulisanmu sesuai jawaban.":"Coba periksa kembali huruf dan harakatnya. Jawaban contoh: "+currentLesson.writingAnswer;
    $("#writingFeedback").className="feedback "+(val===target?"good":"bad");
  }
});
$("#skillContent").addEventListener("submit",e=>{
  if(e.target.id!=="quizForm")return;
  e.preventDefault();
  let score=0;
  currentLesson.quiz.forEach((q,i)=>{
    const chosen=$(`input[name="q${i}"]:checked`);
    const correct=chosen&&Number(chosen.value)===q.answer;
    if(correct)score++;
    const explain=$("#explain"+i);
    explain.textContent=(correct?"✓ Benar. ":"✗ Belum tepat. ")+q.explain;
    explain.className="explain "+(correct?"good":"bad");
  });
  const total=currentLesson.quiz.length;
  const value=Math.round(score/total*100);
  const key="madrasati-score-"+currentLesson.id;
  const previous=Number(localStorage.getItem(key)||0);
  if(value>previous)localStorage.setItem(key,String(value));
  $("#quizResult").innerHTML=`<div class="result-card"><div class="result-score">${value}</div><h3>${value>=75?"Alhamdulillah, bagus!":"Tetap semangat belajar!"}</h3><p>Jawaban benar ${score} dari ${total} soal.</p><p>Nilai terbaik bab ini: ${Math.max(value,previous)}</p></div>`;
  $("#quizResult").scrollIntoView({behavior:"smooth",block:"center"});
});
let recorder,recordChunks=[];
$("#skillContent").addEventListener("click",async e=>{
  if(e.target.id==="recordBtn"){
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){$("#recordStatus").textContent="Perekaman tidak didukung browser/perangkat ini. Kamu tetap dapat berlatih berbicara tanpa rekaman.";return;}
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:true});
      recordChunks=[];recorder=new MediaRecorder(stream);
      recorder.ondataavailable=ev=>{if(ev.data.size)recordChunks.push(ev.data)};
      recorder.onstop=()=>{
        const blob=new Blob(recordChunks,{type:"audio/webm"});
        $("#recordedAudio").src=URL.createObjectURL(blob);$("#recordedAudio").hidden=false;
        stream.getTracks().forEach(t=>t.stop());
        $("#recordStatus").textContent="Rekaman selesai. Dengarkan kembali suaramu.";
      };
      recorder.start();e.target.disabled=true;$("#stopRecord").disabled=false;
      $("#recordStatus").textContent="Sedang merekam... ucapkan kosakata dengan jelas.";
    }catch(err){$("#recordStatus").textContent="Mikrofon tidak dapat diakses. Izinkan akses mikrofon pada browser.";}
  }
  if(e.target.id==="stopRecord"&&recorder&&recorder.state!=="inactive"){recorder.stop();$("#recordBtn").disabled=false;e.target.disabled=true;}
});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
renderLessons();
