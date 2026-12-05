document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive WhatsApp chat language switcher in hero
  const langButtons = document.querySelectorAll(".wa-lang-btn");
  const chatBody = document.getElementById("wa-chat-body");

  const conversations = {
    en: {
      messages: [
        { role: "patient", text: "Hi, got slot tmrw morning for Dr. Lim? Want to do scaling.", time: "9:42 PM" },
        { role: "ai", text: "Hi! Yes, Dr. Lim has slots tomorrow at 10:00 AM and 11:30 AM for scaling. Which time works better for you?", time: "9:42 PM" },
        { role: "patient", text: "10am can. Name is Jason Tan.", time: "9:43 PM" },
        { role: "ai", text: "Booked! You're confirmed with Dr. Lim tomorrow at 10:00 AM. We'll send you a reminder 2 hours before. Need to reschedule anytime? Just message here.", time: "9:43 PM" }
      ],
      badge: "Added to Clinic Calendar · Tomorrow, 10:00 AM"
    },
    bm: {
      messages: [
        { role: "patient", text: "Salam, esok pagi ada slot kosong dengan Dr. Aina tak?", time: "10:15 PM" },
        { role: "ai", text: "Waalaikumussalam! Esok pagi Dr. Aina ada slot pada 9:30 pagi dan 11:00 pagi. Cik nak pilih waktu yang mana?", time: "10:15 PM" },
        { role: "patient", text: "9:30 pagi boleh. Nama saya Nurul.", time: "10:16 PM" },
        { role: "ai", text: "Baik Cik Nurul, temujanji dengan Dr. Aina pada 9:30 pagi esok telah disahkan. Kami akan hantar peringatan sebelum waktu temujanji.", time: "10:16 PM" }
      ],
      badge: "Disimpan ke Kalendar Klinik · Esok, 9:30 AM"
    },
    zh: {
      messages: [
        { role: "patient", text: "你好，请问明天下午林医生有空吗？想预约洗牙。", time: "9:50 PM" },
        { role: "ai", text: "您好！林医生明天下午 2:30 和 4:00 有空位。请问您方便哪一个时间呢？", time: "9:50 PM" },
        { role: "patient", text: "2点半可以，我叫陈伟明。", time: "9:51 PM" },
        { role: "ai", text: "好的陈先生，已为您预约明天下午 2:30 林医生洗牙。我们会在预约前发送提醒，如需更改时间随时发消息即可。", time: "9:51 PM" }
      ],
      badge: "已同步至诊所日历 · 明天 2:30 PM"
    }
  };

  const renderChat = (lang) => {
    if (!chatBody || !conversations[lang]) return;
    const data = conversations[lang];
    chatBody.innerHTML = "";

    data.messages.forEach((m) => {
      const bubble = document.createElement("div");
      bubble.className = `wa-msg ${m.role}`;
      bubble.textContent = m.text;

      const time = document.createElement("span");
      time.className = "wa-time";
      time.textContent = m.time;
      bubble.appendChild(time);

      chatBody.appendChild(bubble);
    });

    const badge = document.createElement("div");
    badge.className = "wa-calendar-badge";
    badge.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${data.badge}</span>`;
    chatBody.appendChild(badge);
  };

  if (langButtons.length && chatBody) {
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        langButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderChat(btn.dataset.lang);
      });
    });
    renderChat("en");
  }

  // Interactive ROI calculator
  const feeInput = document.getElementById("consultation-fee");
  const breakEvenCount = document.getElementById("breakeven-count");
  const breakEvenNote = document.getElementById("breakeven-note");

  if (feeInput && breakEvenCount && breakEvenNote) {
    const monthlyCost = 599;

    const updateRoi = () => {
      const fee = parseFloat(feeInput.value);
      if (!fee || fee <= 0) {
        breakEvenCount.textContent = "—";
        breakEvenNote.textContent = "Enter an average consultation fee to estimate break-even.";
        return;
      }
      const needed = Math.ceil(monthlyCost / fee);
      const totalValue = needed * fee;
      breakEvenCount.textContent = `${needed} appointment${needed === 1 ? "" : "s"} / month`;
      breakEvenNote.textContent =
        `At RM${fee.toFixed(0)} per visit, preventing ${needed} no-shows or booking ${needed} extra visits generates RM${totalValue.toLocaleString()} — covering the RM599 monthly fee.`;
    };

    feeInput.addEventListener("input", updateRoi);
    updateRoi();
  }
});
