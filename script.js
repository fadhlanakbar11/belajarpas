const questions = [
  {
    text: "Saat mempelajari materi baru, kamu paling mudah mengingat...",
    answers: [
      ["Gambar, diagram, atau catatan berwarna", "visual"],
      ["Penjelasan lisan atau diskusi", "auditori"],
      ["Contoh langsung dan praktik", "kinestetik"]
    ]
  },
  {
    text: "Saat membaca buku atau artikel, kamu cenderung...",
    answers: [
      ["Memperhatikan tata letak dan ilustrasi", "visual"],
      ["Membaca dengan mengucapkan kata di kepala", "auditori"],
      ["Mencatat atau membuat rangkuman sambil belajar", "kinestetik"]
    ]
  },
  {
    text: "Jika lupa arah menuju suatu tempat, kamu...",
    answers: [
      ["Mengingat peta atau penanda bangunan", "visual"],
      ["Mengingat petunjuk dari instruksi lisan", "auditori"],
      ["Mengingat rute dari pengalaman jalan di sana", "kinestetik"]
    ]
  },
  {
    text: "Di kelas, kamu paling nyaman belajar melalui...",
    answers: [
      ["Slide, papan tulis, dan video", "visual"],
      ["Ceramah, podcast, dan kelompok diskusi", "auditori"],
      ["Percobaan, permainan, dan kegiatan bergerak", "kinestetik"]
    ]
  },
  {
    text: "Saat menghafal materi ujian, kamu lebih suka...",
    answers: [
      ["Membuat mind map atau kartu bergambar", "visual"],
      ["Mengulang materi dengan suara keras", "auditori"],
      ["Berjalan bolak-balik sambil mengulang", "kinestetik"]
    ]
  },
  {
    text: "Ketika mengerjakan proyek kelompok, kamu senang...",
    answers: [
      ["Merancang tampilan dan ilustrasi", "visual"],
      ["Menyampaikan ide dan berdiskusi", "auditori"],
      ["Membuat model atau langsung mencoba", "kinestetik"]
    ]
  },
  {
    text: "Saat ada instruksi, kamu lebih mudah memahami...",
    answers: [
      ["Instruksi tertulis atau bergambar", "visual"],
      ["Instruksi yang dijelaskan langsung", "auditori"],
      ["Instruksi sambil melihat contoh aksi", "kinestetik"]
    ]
  },
  {
    text: "Lingkungan belajar yang paling membuatmu fokus adalah...",
    answers: [
      ["Rapi dan banyak visual inspiratif", "visual"],
      ["Tenang, tetapi ada penjelasan atau musik", "auditori"],
      ["Nyaman untuk bergerak dan mencoba hal baru", "kinestetik"]
    ]
  }
];

const results = {
  visual: {
    icon: '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8"/><circle cx="12" cy="12" r="2.7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    title: "Gaya Belajar Visual",
    description: "Kamu mudah memahami informasi melalui apa yang bisa dilihat, seperti gambar, warna, diagram, dan tata letak.",
    tips: [
      "Gunakan mind map, highlight berwarna, dan flashcard.",
      "Tonton video pembelajaran dan buat catatan visual.",
      "Susun catatan berdasarkan struktur dan letak halaman."
    ]
  },
  auditori: {
    icon: '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v6H6a2 2 0 0 1-2-2v-4Zm16 0h-3v6h1a2 2 0 0 0 2-2v-4Zm-9 8h2" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/></svg>',
    title: "Gaya Belajar Auditori",
    description: "Kamu mudah menyerap informasi melalui suara, pembicaraan, diskusi, dan penjelasan secara lisan.",
    tips: [
      "Rekam ringkasan lalu dengarkan kembali.",
      "Belajar lewat diskusi atau membaca catatan keras-keras.",
      "Gunakan ritme, rima, atau lagu untuk mengingat materi."
    ]
  },
  kinestetik: {
    icon: '<svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m8 21 2-6-3-3 2-3 3 2 3-2 2 3-3 3 2 6m-7-6h6" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/></svg>',
    title: "Gaya Belajar Kinestetik",
    description: "Kamu belajar paling efektif melalui gerakan, pengalaman langsung, percobaan, dan aktivitas praktik.",
    tips: [
      "Belajar sambil bergerak atau menggunakan objek nyata.",
      "Buat simulasi, praktik, atau mini-project.",
      "Ambil jeda singkat untuk berjalan atau peregangan."
    ]
  }
};

const modal = document.getElementById("kuis");
const identityForm = document.getElementById("identityForm");
const questionScreen = document.getElementById("questionScreen");
const resultScreen = document.getElementById("resultScreen");
let currentQuestion = 0;
let answers = [];
let identity = null;

function openQuiz() {
  modal.hidden = false;
  modal.classList.add("visible");
  document.body.style.overflow = "hidden";
  modal.querySelector("input").focus();
}

function closeQuiz() {
  modal.classList.remove("visible");
  modal.hidden = true;
  document.body.style.overflow = "";
}

function showScreen(screen) {
  document.querySelectorAll(".quiz-screen").forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
}

function renderQuestion() {
  const question = questions[currentQuestion];
  document.getElementById("questionCount").textContent = `Pertanyaan ${currentQuestion + 1} dari ${questions.length}`;
  document.getElementById("progressBar").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.getElementById("questionText").textContent = question.text;

  const answersContainer = document.getElementById("answers");
  answersContainer.innerHTML = "";
  question.answers.forEach(([text, style]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = text;
    button.addEventListener("click", () => chooseAnswer(style));
    answersContainer.appendChild(button);
  });

  document.getElementById("backQuestion").disabled = currentQuestion === 0;
}

function chooseAnswer(style) {
  answers[currentQuestion] = style;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const scores = { visual: 0, auditori: 0, kinestetik: 0 };
  answers.forEach(answer => scores[answer]++);

  const highest = Math.max(...Object.values(scores));
  const winners = Object.keys(scores).filter(style => scores[style] === highest);
  const winner = winners.includes("visual") ? "visual" : winners.includes("auditori") ? "auditori" : winners[0];
  const result = results[winner];

  document.getElementById("resultIcon").innerHTML = result.icon;
  document.getElementById("resultTitle").textContent = result.title;
  document.getElementById("resultDescription").textContent = result.description;
  document.getElementById("resultTips").innerHTML = result.tips.map(tip => `<li>${tip}</li>`).join("");
  const saveStatus = document.getElementById("saveStatus");
  saveStatus.classList.remove("error");
  saveStatus.textContent = "Menyimpan hasil kuis...";
  showScreen(resultScreen);
  saveSubmission(winner);
}

async function saveSubmission(style) {
  const saveStatus = document.getElementById("saveStatus");

  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: identity.name,
        email: identity.email,
        consent: document.getElementById("dataConsent").checked,
        style,
        answers
      })
    });

    if (!response.ok) {
      throw new Error(`Server mengembalikan status ${response.status}`);
    }

    saveStatus.textContent = "Hasil kuis berhasil disimpan.";
  } catch (error) {
    console.error("Gagal menyimpan hasil kuis:", error);
    saveStatus.classList.add("error");
    saveStatus.textContent = "Hasilmu tetap bisa dilihat, tetapi gagal disimpan. Coba lagi saat server dan database tersedia.";
  }
}

document.querySelectorAll("[data-start]").forEach(button => button.addEventListener("click", openQuiz));
document.getElementById("closeQuiz").addEventListener("click", closeQuiz);

identityForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!identityForm.checkValidity()) {
    identityForm.reportValidity();
    return;
  }
  identity = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim()
  };
  showScreen(questionScreen);
  renderQuestion();
});

document.getElementById("backQuestion").addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

document.getElementById("restartQuiz").addEventListener("click", () => {
  currentQuestion = 0;
  answers = [];
  identity = null;
  identityForm.reset();
  showScreen(identityForm);
});

modal.addEventListener("click", event => {
  if (event.target === modal) closeQuiz();
});
