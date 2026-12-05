// Mobile navigation toggle
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Interactive ROI calculator on the Laku AI page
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
