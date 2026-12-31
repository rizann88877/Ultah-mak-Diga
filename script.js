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

  // 3. Pemutar Video Kenangan & Kejutan (folder video/, bapak/, suami/ & pilih file lokal)
  function setupVideoPlayer({ videoId, placeholderId, fileInputId, statusId, defaultPath }) {
    const videoEl = document.getElementById(videoId);
    const placeholderEl = document.getElementById(placeholderId);
    const fileInputEl = document.getElementById(fileInputId);
    const statusEl = document.getElementById(statusId);
    if (!videoEl || !placeholderEl || !fileInputEl || !statusEl) return;

    let activeObjectUrl = null;

    function showPlaceholder() {
      placeholderEl.hidden = false;
      statusEl.innerHTML = `Simpan video sebagai <code>${defaultPath}</code> atau pilih file video.`;
    }

    function hidePlaceholder(labelText) {
      placeholderEl.hidden = true;
      statusEl.textContent = labelText;
    }

    videoEl.addEventListener("loadeddata", () => {
      if (!activeObjectUrl) {
        hidePlaceholder(`Memutar video dari ${defaultPath}`);
      }
    });

    videoEl.addEventListener("error", () => {
      if (!activeObjectUrl) {
        showPlaceholder();
      }
    });

    const sourceEl = videoEl.querySelector("source");
    if (sourceEl) {
      sourceEl.addEventListener("error", () => {
        if (!activeObjectUrl) {
          showPlaceholder();
        }
      });
    }

    fileInputEl.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
      }
      activeObjectUrl = URL.createObjectURL(file);
      videoEl.src = activeObjectUrl;
      videoEl.load();
      hidePlaceholder(`Video dipilih: ${file.name}`);
    });
  }

  setupVideoPlayer({
    videoId: "bapak-video",
    placeholderId: "bapak-placeholder",
    fileInputId: "bapak-file-input",
    statusId: "bapak-status",
    defaultPath: "bapak/video.mp4",
  });

  setupVideoPlayer({
    videoId: "suami-video",
    placeholderId: "suami-placeholder",
    fileInputId: "suami-file-input",
    statusId: "suami-status",
    defaultPath: "suami/video.mp4",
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

  // 5. Musik Latar Lembut (MP3 - Tulus Monokrom Cover)
  const musicToggle = document.getElementById("music-toggle");
  const bgMusic = new Audio("musik/monokrom-cover.mp3");
  bgMusic.loop = true;
  bgMusic.volume = 0.6;
  let isPlaying = false;

  function updateMusicButton() {
    const label = musicToggle.querySelector(".btn-label");
    musicToggle.setAttribute("aria-pressed", String(isPlaying));
    label.textContent = isPlaying ? "Jeda Musik" : "Putar Musik";
  }

  bgMusic.addEventListener("ended", () => {
    if (!bgMusic.loop) {
      isPlaying = false;
      updateMusicButton();
    }
  });

  musicToggle.addEventListener("click", async () => {
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      updateMusicButton();
    } else {
      try {
        await bgMusic.play();
        isPlaying = true;
      } catch (err) {
        isPlaying = false;
      }
      updateMusicButton();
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
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        item.classList.add("visible");
      } else {
        observer.observe(item);
      }
    });
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }
})();
