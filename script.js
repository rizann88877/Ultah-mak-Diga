(() => {
  const STORAGE_KEY = "mama_diga_birthday_wishes_v1";

  // 1. Efek Konfeti Emas & Cream
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  const confettiColors = ["#C9A24D", "#E5C77B", "#D8A79E", "#8E9B7E", "#FFF5DC"];
  let particles = [];
  let animFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function launchConfetti(count = 110) {
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -15 - Math.random() * (canvas.height * 0.35),
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 3.2,
        vy: 2.2 + Math.random() * 3.6,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        color: confettiColors[i % confettiColors.length],
        opacity: 0.92,
      });
    }
    if (!animFrameId) {
      animateConfetti();
    }
  }

  function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.y < canvas.height + 24 && p.opacity > 0.05);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;
      if (p.y > canvas.height * 0.78) {
        p.opacity -= 0.015;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.opacity);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    if (particles.length > 0) {
      animFrameId = requestAnimationFrame(animateConfetti);
    } else {
      animFrameId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  // Tombol Buka Kejutan & Tombol Konfeti
  const openSurpriseBtn = document.getElementById("open-surprise-btn");
  const confettiTrigger = document.getElementById("confetti-trigger");
  const suratSection = document.getElementById("surat-section");

  openSurpriseBtn.addEventListener("click", () => {
    launchConfetti(140);
    suratSection.scrollIntoView({ behavior: "smooth" });
  });

  confettiTrigger.addEventListener("click", () => {
    launchConfetti(110);
  });

  // 2. Amplop Surat Interaktif
  const envelope = document.getElementById("envelope");
  const toggleLetterBtn = document.getElementById("toggle-letter-btn");

  function setEnvelopeState(isOpen) {
    envelope.classList.toggle("open", isOpen);
    envelope.setAttribute("aria-expanded", String(isOpen));
    toggleLetterBtn.textContent = isOpen ? "Tutup Amplop" : "Buka Amplop";
  }

  envelope.addEventListener("click", () => {
    setEnvelopeState(!envelope.classList.contains("open"));
  });

  envelope.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setEnvelopeState(!envelope.classList.contains("open"));
    }
  });

  toggleLetterBtn.addEventListener("click", () => {
    setEnvelopeState(!envelope.classList.contains("open"));
  });

  // 3. Pemutar Video Kenangan (folder video/ & pilih file lokal)
  const memoryVideo = document.getElementById("memory-video");
  const videoPlaceholder = document.getElementById("video-placeholder");
  const videoFileInput = document.getElementById("video-file-input");
  const videoStatus = document.getElementById("video-status");
  let activeObjectUrl = null;

  function showVideoPlaceholder() {
    videoPlaceholder.hidden = false;
    videoStatus.innerHTML = 'Simpan video sebagai <code>video/kenangan.mp4</code> atau pilih file video.';
  }

  function hideVideoPlaceholder(labelText) {
    videoPlaceholder.hidden = true;
    videoStatus.textContent = labelText;
  }

  memoryVideo.addEventListener("loadeddata", () => {
    if (!activeObjectUrl) {
      hideVideoPlaceholder("Memutar video dari folder video/kenangan.mp4");
    }
  });

  memoryVideo.addEventListener("error", () => {
    if (!activeObjectUrl) {
      showVideoPlaceholder();
    }
  });

  const videoSource = memoryVideo.querySelector("source");
  if (videoSource) {
    videoSource.addEventListener("error", () => {
      if (!activeObjectUrl) {
        showVideoPlaceholder();
      }
    });
  }

  videoFileInput.addEventListener("change", (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
    }
    activeObjectUrl = URL.createObjectURL(file);
    memoryVideo.src = activeObjectUrl;
    memoryVideo.load();
    hideVideoPlaceholder(`Video dipilih: ${file.name}`);
  });

  // 4. Kue & Tiup Lilin Interaktif
  const cake = document.getElementById("cake");
  const cakeMessage = document.getElementById("cake-message");
  const blowBtn = document.getElementById("blow-candles-btn");
  const relightBtn = document.getElementById("relight-candles-btn");

  blowBtn.addEventListener("click", () => {
    cake.classList.add("blown");
    cakeMessage.textContent = "Selamat ulang tahun, Mama Diga! Semoga semua doa baik terkabul.";
    blowBtn.hidden = true;
    relightBtn.hidden = false;
    launchConfetti(150);
  });

  relightBtn.addEventListener("click", () => {
    cake.classList.remove("blown");
    cakeMessage.textContent = "Lilin kembali menyala—klik tombol di bawah untuk meniupnya!";
    blowBtn.hidden = false;
    relightBtn.hidden = true;
  });

  // 5. Musik Latar Lembut (Web Audio API - "Happy Birthday")
  const musicToggle = document.getElementById("music-toggle");
  let audioCtx = null;
  let isPlaying = false;
  let melodyTimer = null;
  let noteIndex = 0;

  // Frekuensi (Hz) & durasi (detik) untuk melodi "Happy Birthday"
  const melody = [
    [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [349.23, 0.55], [329.63, 0.95],
    [261.63, 0.35], [261.63, 0.25], [293.66, 0.55], [261.63, 0.55], [392.0, 0.55], [349.23, 0.95],
    [261.63, 0.35], [261.63, 0.25], [523.25, 0.55], [440.0, 0.55], [349.23, 0.55], [329.63, 0.55], [293.66, 0.85],
    [466.16, 0.35], [466.16, 0.25], [440.0, 0.55], [349.23, 0.55], [392.0, 0.55], [349.23, 1.05],
  ];

  function playNote(freq, duration) {
    if (!audioCtx || !isPlaying) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration + 0.02);
  }

  function scheduleNextNote() {
    if (!isPlaying) return;
    const [freq, dur] = melody[noteIndex];
    playNote(freq, dur);
    noteIndex = (noteIndex + 1) % melody.length;
    melodyTimer = setTimeout(scheduleNextNote, dur * 1000);
  }

  function updateMusicButton() {
    const label = musicToggle.querySelector(".btn-label");
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    label.textContent = isPlaying ? "Jeda Musik" : "Putar Musik";
  }

  musicToggle.addEventListener("click", async () => {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      await audioCtx.resume();
    }

    isPlaying = !isPlaying;
    updateMusicButton();

    if (isPlaying) {
      noteIndex = 0;
      scheduleNextNote();
    } else if (melodyTimer) {
      clearTimeout(melodyTimer);
      melodyTimer = null;
    }
  });

  // 6. Kotak Ucapan & Doa Keluarga (localStorage)
  const wishForm = document.getElementById("wish-form");
  const wishNameInput = document.getElementById("wish-name");
  const wishTextInput = document.getElementById("wish-text");
  const wishesList = document.getElementById("wishes-list");

  const defaultWishes = [
    {
      name: "Keluarga Besar",
      text: "Selamat ulang tahun, Mama Diga! Semoga selalu diberi kesehatan, kebahagiaan, dan umur yang penuh berkah.",
      date: "Hari Ini",
    },
    {
      name: "Anak-anak Tersayang",
      text: "Terima kasih sudah menjadi Mama terbaik yang selalu sabar, hangat, dan mendoakan kami setiap hari.",
      date: "Hari Ini",
    },
  ];

  function loadWishes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Abaikan error penyimpanan jika browser membatasi localStorage
    }
    return defaultWishes;
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Abaikan jika penyimpanan tidak tersedia
    }
  }

  function renderWishes() {
    const wishes = loadWishes();
    wishesList.innerHTML = "";

    wishes.forEach((item) => {
      const card = document.createElement("article");
      card.className = "wish-item";

      const header = document.createElement("div");
      header.className = "wish-item-header";

      const nameEl = document.createElement("span");
      nameEl.className = "wish-item-name";
      nameEl.textContent = item.name;

      const dateEl = document.createElement("span");
      dateEl.className = "wish-item-date";
      dateEl.textContent = item.date;

      const textEl = document.createElement("p");
      textEl.className = "wish-item-text";
      textEl.textContent = item.text;

      header.append(nameEl, dateEl);
      card.append(header, textEl);
      wishesList.appendChild(card);
    });
  }

  wishForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = wishNameInput.value.trim();
    const text = wishTextInput.value.trim();
    if (!name || !text) return;

    const current = loadWishes();
    const nowLabel = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    current.unshift({ name, text, date: nowLabel });
    saveWishes(current);
    renderWishes();
    wishForm.reset();
    launchConfetti(60);
  });

  renderWishes();

  // 7. Animasi Muncul Saat Scroll
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item) => observer.observe(item));
})();
