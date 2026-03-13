// ===== STARS =====
      const starsEl = document.getElementById("stars");
      for (let i = 0; i < 120; i++) {
        const s = document.createElement("div");
        s.className = "star";
        const size = Math.random() * 3 + 1;
        s.style.cssText = `width:${size}px;height:${size}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;--d:${Math.random() * 3 + 1.5}s;animation-delay:${Math.random() * 3}s`;
        starsEl.appendChild(s);
      }

      // ===== GAME DATA =====
      // 🎯 غيّر المبلغ هنا!
      const GIFT_AMOUNT = 1000; // ← اكتب المبلغ الحقيقي هنا (بالجنيه)
      const CURRENCY = "جنيه";
      const SUCCESS_MSG =
        "ماشاءالله عليكِ يا رحاب ذكية! 🎉 عيدك مبارك يا حبيبتي 💛";

      let attemptsLeft = 7;
      let gameOver = false;
      const MAX_ATTEMPTS = 7;

      // Build attempt dots
      const attRow = document.getElementById("attemptsRow");
      for (let i = 0; i < MAX_ATTEMPTS; i++) {
        const d = document.createElement("div");
        d.className = "attempt-dot";
        d.id = `dot-${i}`;
        attRow.appendChild(d);
      }

      function checkGuess() {
        if (gameOver) return;
        const input = document.getElementById("guessInput");
        const val = parseInt(input.value);
        if (!input.value || isNaN(val) || val < 0) {
          shakeInput();
          return;
        }

        const dotIdx = MAX_ATTEMPTS - attemptsLeft;
        const dot = document.getElementById(`dot-${dotIdx}`);
        const msg = document.getElementById("resultMsg");
        const hintText = document.getElementById("hintText");
        const hintPlaceholder = document.getElementById("hintPlaceholder");

        hintPlaceholder.style.display = "none";
        hintText.style.display = "block";

        const diff = Math.abs(val - GIFT_AMOUNT);

        if (val === GIFT_AMOUNT) {
          dot.className = "attempt-dot used-right";
          endGame(true, val);
          return;
        }

        dot.className = "attempt-dot used-wrong";
        attemptsLeft--;

        // Directional hint with warmth indicator
        const direction = val < GIFT_AMOUNT ? "أكتر 🔼" : "أقل 🔽";
        let warmth = "";
        const pct = diff / GIFT_AMOUNT;
        if (pct <= 0.05) warmth = "🔥🔥🔥 حار جداً!";
        else if (pct <= 0.15) warmth = "🔥🔥 حار!";
        else if (pct <= 0.3) warmth = "🌡️ دافي شوية";
        else if (pct <= 0.6) warmth = "❄️ بارد";
        else warmth = "🧊 بارد جداً!";

        hintText.textContent = `${direction}  —  ${warmth}`;

        if (attemptsLeft > 0) {
          msg.className = "result-msg wrong";
          msg.textContent = `باقي ${attemptsLeft} محاولة 😅`;
          msg.style.display = "block";
        } else {
          endGame(false, val);
          return;
        }
        input.value = "";
        input.focus();
      }

      function endGame(won, guessed) {
        gameOver = true;
        document.getElementById("gameInputArea").style.display = "none";
        document.getElementById("resultMsg").style.display = "none";
        const reveal = document.getElementById("revealScreen");
        reveal.classList.add("active");
        document.getElementById("revealIcon").textContent = "💸";

        if (won) {
          document.getElementById("revealAnswer").textContent =
            `🎉 ${GIFT_AMOUNT} ${CURRENCY}! 🎉`;
          document.getElementById("revealSub").textContent = SUCCESS_MSG;
          openGiftLid();
          setTimeout(() => fireConfetti(), 300);
          setTimeout(() => fireConfetti(), 800);
          setTimeout(() => fireConfetti(), 1400);
        } else {
          document.getElementById("revealAnswer").textContent =
            `العيدية كانت ${GIFT_AMOUNT} ${CURRENCY} 💰`;
          document.getElementById("revealSub").textContent =
            "خلص الوقت! المرة الجاية هتعرفيها 😄💛";
          openGiftLid();
        }
      }

      function openGiftLid() {
        const lid = document.getElementById("giftLid");
        lid.style.transform = "rotate(-40deg) translateY(-20px)";
        lid.style.transition = "transform 0.5s ease";
      }

      function shakeInput() {
        const inp = document.getElementById("guessInput");
        inp.style.animation = "shake 0.3s ease";
        inp.addEventListener("animationend", () => (inp.style.animation = ""), {
          once: true,
        });
      }

      // Enter key
      document.getElementById("guessInput").addEventListener("keydown", (e) => {
        if (e.key === "Enter") checkGuess();
      });

      // Confetti
      function fireConfetti() {
        const colors = [
          "#D4A017",
          "#F5D76E",
          "#2E9E6E",
          "#E74C3C",
          "#FFFFFF",
          "#FFD700",
        ];
        for (let i = 0; i < 60; i++) {
          const c = document.createElement("div");
          c.className = "confetti-piece";
          c.style.cssText = `
      left:${Math.random() * 100}%;
      top:${Math.random() * 40 + 30}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      width:${Math.random() * 10 + 5}px; height:${Math.random() * 10 + 5}px;
      border-radius:${Math.random() > 0.5 ? "50%" : "2px"};
      opacity:1;
      transform:rotate(${Math.random() * 360}deg);
      animation: fallDown ${Math.random() * 2 + 1}s ease-out ${Math.random() * 0.5}s forwards;
    `;
          document.body.appendChild(c);
          setTimeout(() => c.remove(), 3000);
        }
        // sparks
        for (let i = 0; i < 20; i++) {
          const sp = document.createElement("div");
          sp.className = "spark";
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.random() * 150 + 80;
          sp.style.cssText = `
      left:${Math.random() * 80 + 10}%; top:${Math.random() * 50 + 20}%;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      --tx:${Math.cos(angle) * dist}px; --ty:${Math.sin(angle) * dist}px;
      animation-delay:${Math.random() * 0.3}s;
    `;
          document.body.appendChild(sp);
          setTimeout(() => sp.remove(), 1200);
        }
      }

      // Kahk vote
      function pickKahk(btn, name, msg) {
        document
          .querySelectorAll(".kahk-btn")
          .forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        const resp = document.getElementById("kahkResponse");
        document.getElementById("kahkResponseText").textContent = msg;
        document.getElementById("eatEncourage").textContent =
          "😂 كولي منها براحتك، العيد بيجي مرة في السنة!";
        resp.classList.remove("show");
        void resp.offsetWidth;
        resp.classList.add("show");
      }

      // inject fall animation
      const styleEl = document.createElement("style");
      styleEl.textContent = `
  @keyframes fallDown {
    0%{transform:rotate(0deg) translateY(0);opacity:1}
    100%{transform:rotate(${Math.random() * 360 + 180}deg) translateY(200px);opacity:0}
  }
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    25%{transform:translateX(-8px)}
    75%{transform:translateX(8px)}
  }
`;
      document.head.appendChild(styleEl);

      // ===== MEMORIES =====
      function displayMemoryImage(event) {
        const uploader = event.target;
        if (uploader.files && uploader.files[0]) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const memoryImage = document.getElementById('memoryImage');
                const memoryDisplay = document.getElementById('memoryDisplay');
                memoryImage.src = e.target.result;
                memoryDisplay.style.display = 'block';
            }
            reader.readAsDataURL(uploader.files[0]);
        }
      }