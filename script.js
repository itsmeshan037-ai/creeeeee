/* ===================================================
   🎂 BIRTHDAY EXPERIENCE — Pure Vanilla JS
   =================================================== */

(function () {
  "use strict";

  // ===== STATE =====
  const PHASES = ["opening", "chaos", "cards", "story", "finale"];
  let currentPhase = 0;
  let heartsActive = false;

  // ===== HELPERS =====
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function setProgress(step) {
    const pct = (step / (PHASES.length - 1)) * 100;
    $("#progress-fill").style.width = pct + "%";
  }

  function goToPhase(index) {
    const oldEl = $("#phase-" + PHASES[currentPhase]);
    const newEl = $("#phase-" + PHASES[index]);
    oldEl.classList.add("fade-out");
    setTimeout(() => {
      oldEl.classList.remove("active", "fade-out");
      newEl.classList.add("active");
      currentPhase = index;
      setProgress(index);
      if (index > 0) heartsActive = true;
      initPhase(PHASES[index]);
    }, 500);
  }

  function nextPhase() {
    if (currentPhase < PHASES.length - 1) goToPhase(currentPhase + 1);
  }

  // ===== TOUCH PARTICLES =====
  document.addEventListener("click", function (e) {
    const el = document.createElement("div");
    el.className = "touch-particle";
    el.style.left = (e.clientX - 5) + "px";
    el.style.top = (e.clientY - 5) + "px";
    $("#touch-particles").appendChild(el);
    setTimeout(() => el.remove(), 600);
  });

  // ===== FLOATING HEARTS =====
  const HEART_EMOJIS = ["❤️", "💛", "🧡", "💖", "✨", "🌟", "💫", "🎉"];
  document.addEventListener("click", function (e) {
    if (!heartsActive) return;
    const el = document.createElement("span");
    el.className = "float-heart";
    el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    el.style.left = (e.clientX - 12) + "px";
    el.style.top = (e.clientY - 12) + "px";
    $("#floating-hearts").appendChild(el);
    setTimeout(() => el.remove(), 1500);
  });

  // ===== PHASE INIT =====
  function initPhase(name) {
    switch (name) {
      case "opening": initOpening(); break;
      case "chaos": initChaos(); break;
      case "cards": initCards(); break;
      case "story": initStory(); break;
      case "finale": initFinale(); break;
    }
  }

  // ===================================================
  // PHASE 1: CINEMATIC OPENING
  // ===================================================
  function initOpening() {
    const lines = [
      "Initializing something special...",
      "Loading memories... 💭",
      "Preparing surprises... 🎁",
      "Calibrating happiness levels... 📈",
      "Almost ready... ✨",
    ];
    let lineIdx = 0;
    let pct = 0;
    const typingEl = $("#typing-line");
    const barEl = $("#loading-bar");
    const pctEl = $("#loading-pct");
    const btnStart = $("#btn-start");

    // Typing lines
    function showLine() {
      typingEl.textContent = "";
      const text = lines[lineIdx];
      let ci = 0;
      const ti = setInterval(() => {
        typingEl.textContent += text[ci];
        ci++;
        if (ci >= text.length) {
          clearInterval(ti);
          if (lineIdx < lines.length - 1) {
            lineIdx++;
            setTimeout(showLine, 600);
          }
        }
      }, 40);
    }
    showLine();

    // Loading bar
    const loadInterval = setInterval(() => {
      pct += 2;
      if (pct >= 100) { pct = 100; clearInterval(loadInterval); }
      barEl.style.width = pct + "%";
      pctEl.textContent = pct + "%";
      if (pct >= 100) {
        setTimeout(() => {
          btnStart.classList.remove("hidden");
        }, 300);
      }
    }, 60);

    btnStart.onclick = function () { nextPhase(); };
  }

  // ===================================================
  // PHASE 2: PLAYFUL CHAOS
  // ===================================================
  function initChaos() {
    const compliments = [
      "You're literally the best human ever 💯",
      "Your smile could power a city ⚡",
      "You're the reason WiFi was invented 📡",
      "NASA called — they want their star back ⭐",
      "You're so cool, ice cubes are jealous 🧊",
      "You make puppies look boring 🐶",
      "Legend says you were born awesome 🦸",
    ];
    const noTexts = [
      "No 😢", "Are you sure?! 😳", "Think again! 🤔",
      "Wrong answer! 😤", "Impossible! 🙅", "Try harder! 💪",
      "You can't escape! 🏃", "Accept it! 🥺", "FINE, you're amazing! 🎉",
    ];
    let noClickCount = 0;
    let complimentIdx = 0;

    const complimentEl = document.querySelector(".compliment-text");
    const btnYes = $("#btn-yes");
    const btnNo = $("#btn-no");
    const slider = $("#mood-slider");
    const moodLabel = $("#mood-label");

    // Show first compliment
    complimentEl.textContent = compliments[0];

    // Rotate compliments
    const compInterval = setInterval(() => {
      complimentIdx = (complimentIdx + 1) % compliments.length;
      complimentEl.style.opacity = "0";
      setTimeout(() => {
        complimentEl.textContent = compliments[complimentIdx];
        complimentEl.style.opacity = "1";
      }, 300);
    }, 2500);

    // Yes button
    btnYes.onclick = function () {
      clearInterval(compInterval);
      burstEmojis(8);
      nextPhase();
    };

    // No button — moves around but stays tappable
    btnNo.onclick = function () {
      noClickCount++;
      if (noClickCount < noTexts.length) {
        btnNo.textContent = noTexts[noClickCount];
        // Shake the whole section
        $(".phase-content").classList.add("shake");
        setTimeout(() => $(".phase-content").classList.remove("shake"), 500);
        // Move button randomly within bounds
        const maxX = Math.min(window.innerWidth - 160, 200);
        const maxY = 60;
        const rx = (Math.random() - 0.5) * maxX;
        const ry = Math.random() * maxY;
        btnNo.style.transform = "translate(" + rx + "px, " + ry + "px)";
        burstEmojis(3);
      } else {
        // Give up — proceed
        clearInterval(compInterval);
        burstEmojis(10);
        nextPhase();
      }
    };

    // Slider
    slider.oninput = function () {
      const v = slider.value;
      const labels = ["Meh 😐", "Getting there 🙂", "Excited! 😄", "HYPED! 🤩", "MAXIMUM BIRTHDAY! 🎉🎂🥳"];
      const li = Math.floor(v / 25);
      moodLabel.textContent = v + "% — " + labels[Math.min(li, labels.length - 1)];
    };
  }

  function burstEmojis(count) {
    const container = $("#emoji-burst");
    const emojis = ["🎉", "🥳", "🎊", "💖", "⭐", "🎈", "✨", "🎂", "🍰", "💐"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = (20 + Math.random() * 60) + "%";
      el.style.top = (40 + Math.random() * 30) + "%";
      el.style.animationDelay = (i * 0.1) + "s";
      container.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  }
  // ===================================================
  // PHASE 3: MESSAGE CARDS
  // ===================================================
  function initCards() {

    const messages = [
      {emoji:"⭐", text:"Life antha serious gaa teskokuu chill vundu nalaa"},
      {emoji:"🔥", text:"Inka nunche anna sadavadam start chyyyyyy"},
      {emoji:"🌈", text:"Arundhati kanaa yekuva mood swings amma nikuu"},
      {emoji:"🎧", text:"Naa mata vini singer ayepoo nuvuu cepthaa"},
      {emoji:"💤", text:"yepudu padukokundha panulu ceyadam nerchukoo(Anni tap chy custuu kurchokundhaa)"}
    ];

    const container = $("#cards-container");
    const btn = $("#btn-cards-continue");

    container.innerHTML = "";
    btn.classList.add("hidden");

    messages.forEach((msg, i) => {
      const card = document.createElement("div");
      card.className = "glass-card message-card " + (i%2?"from-right":"from-left");

      card.innerHTML = `
        <div class="card-emoji">${msg.emoji}</div>
        <div class="card-text">${msg.text}</div>
      `;

      container.appendChild(card);

      setTimeout(()=>card.classList.add("visible"), 200*i);

      card.onclick = () => {
        card.classList.toggle("tapped");

        if(container.querySelectorAll(".tapped").length === messages.length){
          btn.classList.remove("hidden");
        }
      };
    });

  btn.onclick = () => nextPhase();
}

  // ===================================================
  // PHASE 3: MICRO FUN
  // ===================================================
  function initMicrofun() {
    let score = 0;
    const totalBalloons = 12;
    const field = $("#balloon-field");
    const scoreEl = $("#balloon-score");
    field.innerHTML = "";

    for (let i = 0; i < totalBalloons; i++) {
      const btn = document.createElement("button");
      btn.className = "balloon-btn";
      btn.textContent = "🎈";
      btn.style.left = (5 + (i % 4) * 24 + Math.random() * 8) + "%";
      btn.style.top = (5 + Math.floor(i / 4) * 30 + Math.random() * 8) + "%";
      btn.style.animationDelay = (i * 0.25) + "s";
      btn.onclick = function () {
        if (btn.classList.contains("balloon-pop")) return;
        btn.textContent = "💥";
        btn.classList.add("balloon-pop");
        score++;
        scoreEl.textContent = score;
        if (score >= totalBalloons) {
          setTimeout(() => switchToEnergy(), 500);
        }
      };
      field.appendChild(btn);
    }
  }

  function switchToEnergy() {
    $("#balloon-phase").classList.remove("active");
    $("#energy-phase").classList.add("active");
    initEnergy();
  }

  function initEnergy() {
    let energy = 0;
    const barEl = $("#energy-bar");
    const pctEl = $("#energy-pct");
    const btn = $("#btn-energy");

    btn.onclick = function () {
      energy = Math.min(energy + 6, 100);
      barEl.style.width = energy + "%";
      pctEl.textContent = energy + "% charged";
      if (energy >= 70) {
        barEl.style.background = "linear-gradient(90deg, #e8a44a, #e06377, #c76bdb)";
      }
      if (energy >= 100) {
        btn.textContent = "🎉 FULLY CHARGED! 🎉";
        btn.onclick = null;
        setTimeout(() => nextPhase(), 800);
      }
    };
  }

  // ===================================================
  // PHASE 4: STORY
  // ===================================================
  function initStory() {
    const messages = [
      { emoji: "🌅", text: "Inko year world somehow survive ayyindi…" },
      { emoji: "💫", text: "Endhukante ee rojuna oka potti psycho garu puttaru 🤣" },
      { emoji: "🌸", text: "Normal moments ki colors vesenatu color full gaa cestav" },
      { emoji: "🎭", text: "Nuvu comedy kadu but netho vuntey funny ganey vuntaa yepuduu" },
      { emoji: "💎", text: "Someone rareeee. Someone irreplaceable." },
      { emoji: "🎂", text: "Sare yelaka pilla inka " },
    ];
    let idx = 0;
    const emojiEl = $("#story-emoji");
    const textEl = $("#story-text");
    const dotsWrap = $("#story-dots");
    const btnNext = $("#btn-story-next");

    // Build dots
    dotsWrap.innerHTML = "";
    messages.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "dot" + (i === 0 ? " active" : "");
      dotsWrap.appendChild(d);
    });

    function showMsg(i) {
      emojiEl.classList.add("story-fade-out");
      textEl.classList.add("story-fade-out");
      setTimeout(() => {
        emojiEl.textContent = messages[i].emoji;
        textEl.textContent = messages[i].text;
        emojiEl.classList.remove("story-fade-out");
        textEl.classList.remove("story-fade-out");
        // Update dots
        dotsWrap.querySelectorAll(".dot").forEach((d, di) => {
          d.classList.toggle("active", di <= i);
        });
      }, 400);
    }

    btnNext.onclick = function () {
      idx++;
      if (idx < messages.length) {
        showMsg(idx);
        if (idx === messages.length - 1) {
          btnNext.textContent = "See Your Surprise! 🎁";
        }
      } else {
        nextPhase();
      }
    };
  }

  // ===================================================
  // PHASE 5: GRAND FINALE
  // ===================================================
  function initFinale() {
    // Confetti
    launchConfetti(100);

    // Fireworks
    setTimeout(() => launchFireworks(), 500);
    setTimeout(() => launchFireworks(), 1500);
    setTimeout(() => launchFireworks(), 3000);

    // Floating balloons
    launchFloatingBalloons(12);

    // Staggered reveals
    const title = $("#finale-title");
    const cake = $("#finale-cake");
    const msg = $("#finale-message");
    const photos = $("#finale-photos");
    const replay = $("#btn-replay");

    setTimeout(() => { title.classList.remove("hidden"); title.classList.add("finale-enter-1"); }, 300);
    setTimeout(() => { cake.classList.remove("hidden"); cake.classList.add("finale-enter-2"); }, 1000);
    setTimeout(() => { msg.classList.remove("hidden"); msg.classList.add("finale-enter-3"); }, 1800);
    setTimeout(() => { if(photos) photos.classList.remove("hidden"); photos.classList.add("finale-enter-4"); }, 2600);
    setTimeout(() => { replay.classList.remove("hidden"); replay.classList.add("finale-enter-5"); }, 3400);

    // Continuous confetti bursts
    const confettiInterval = setInterval(() => launchConfetti(30), 4000);

    replay.onclick = function () {
      clearInterval(confettiInterval);
      resetAll();
    };

    // Easter egg
    $("#easter-egg").onclick = function () {
      alert("🥚 You found the Easter egg! You're EXTRA special! 💖");
    };
  }

  function launchConfetti(count) {
    const container = $("#confetti-container");
    const colors = ["#e8a44a", "#e06377", "#c76bdb", "#4ac5e8", "#5de060", "#e0d460", "#e06060"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti-piece";
      const size = 6 + Math.random() * 10;
      piece.style.width = size + "px";
      piece.style.height = size * (Math.random() > 0.5 ? 0.6 : 1) + "px";
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.left = Math.random() * 100 + "%";
      piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      piece.style.animationDuration = (2 + Math.random() * 3) + "s";
      piece.style.animationDelay = (Math.random() * 2) + "s";
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 6000);
    }
  }

  function launchFireworks() {
    const container = $("#fireworks-container");
    const cx = 20 + Math.random() * 60;
    const cy = 15 + Math.random() * 40;
    const colors = ["#e8a44a", "#e06377", "#c76bdb", "#4ac5e8", "#5de060"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const particles = 20 + Math.floor(Math.random() * 15);

    for (let i = 0; i < particles; i++) {
      const p = document.createElement("div");
      p.className = "firework-particle";
      p.style.left = cx + "%";
      p.style.top = cy + "%";
      p.style.backgroundColor = color;
      p.style.boxShadow = "0 0 6px " + color;
      const angle = (Math.PI * 2 * i) / particles;
      const dist = 60 + Math.random() * 80;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      p.style.setProperty("--tx", tx + "px");
      p.style.setProperty("--ty", ty + "px");
      p.style.animation = "none";
      container.appendChild(p);
      // Trigger reflow, then animate
      requestAnimationFrame(() => {
        p.style.animation = "fireworkBurstCustom 1.2s ease-out forwards";
        p.style.setProperty("animation-name", "fireworkBurstCustom");
        // Use inline keyframes via transform
        let start = null;
        function animate(ts) {
          if (!start) start = ts;
          const elapsed = ts - start;
          const progress = Math.min(elapsed / 1200, 1);
          const ease = 1 - Math.pow(1 - progress, 3);
          p.style.transform = "translate(" + (tx * ease) + "px, " + (ty * ease + progress * 30) + "px) scale(" + (1 - progress * 0.5) + ")";
          p.style.opacity = (1 - progress).toString();
          if (progress < 1) requestAnimationFrame(animate);
          else p.remove();
        }
        requestAnimationFrame(animate);
      });
    }
  }

  function launchFloatingBalloons(count) {
    const container = $("#rising-emojis");
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const b = document.createElement("span");
      b.className = "float-balloon";
      b.textContent = "🎈";
      b.style.left = (5 + i * (90 / count)) + "%";
      b.style.animationDuration = (3 + Math.random() * 4) + "s";
      b.style.animationDelay = (i * 0.4) + "s";
      b.style.fontSize = (32 + Math.random() * 20) + "px";
      container.appendChild(b);
      setTimeout(() => b.remove(), 8000);
    }
  }

  // ===== RESET =====
  function resetAll() {
    // Hide all phases
    PHASES.forEach((p) => {
      const el = $("#phase-" + p);
      el.classList.remove("active", "fade-out");
    });
    // Reset finale elements
    ["#finale-title", "#finale-cake", "#finale-message", "#btn-replay"]
    .forEach((sel) => {
        const el = $(sel);
        if(!el) return;

    el.classList.add("hidden");
    el.classList.remove(
        "finale-enter-1",
        "finale-enter-2",
        "finale-enter-3",
        "finale-enter-4",
        "finale-enter-5"
    );
    });

    // Reset micro fun
    const bp = $("#balloon-phase");
    const ep = $("#energy-phase");
    if(bp) bp.classList.add("active");
    if(ep) ep.classList.remove("active");

    // Reset No button
    const btnNo = $("#btn-no");
    if (btnNo) { btnNo.textContent = "No 😢"; btnNo.style.transform = ""; }
    // Reset energy
    const ebar = $("#energy-bar");
    if (ebar) { ebar.style.width = "0%"; ebar.style.background = ""; }
    const epct = $("#energy-pct");
    if (epct) epct.textContent = "0% charged";
    // Reset loading
    const lbar = $("#loading-bar");
    if (lbar) lbar.style.width = "0%";
    const lpct = $("#loading-pct");
    if (lpct) lpct.textContent = "0%";
    $("#btn-start").classList.add("hidden");
    // Clear containers
    $("#confetti-container").innerHTML = "";
    $("#fireworks-container").innerHTML = "";
    const float = $("#rising-emojis");
    if(float) float.innerHTML = "";
    // Reset state
    currentPhase = 0;
    heartsActive = false;
    setProgress(0);
    // Start
    $("#phase-opening").classList.add("active");
    initOpening();
  }

  // ===== INIT =====
  setProgress(0);
  initOpening();
})();
