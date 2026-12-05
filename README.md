# Laku AI Website

Bare-bones static website for **Laku AI** — a managed 24/7 AI receptionist for clinics on WhatsApp and Instagram.

Zero dependencies and no build step — ready to host directly on GitHub Pages.

## Files

- `index.html` — Laku AI landing page (overview, patient experience, clinic features, safety & PDPA boundaries, managed operations, onboarding, pricing, interactive ROI estimator)
- `styles.css` — Responsive stylesheet
- `script.js` — Mobile nav toggle and interactive ROI break-even estimator
- `.nojekyll` — Tells GitHub Pages to serve static files directly

## Hosting on GitHub Pages

1. Initialize a Git repository and push this folder to a GitHub repository (e.g. `laku-ai`).
   ```bash
   git init
   git add .
   git commit -m "Initial Laku AI website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/laku-ai.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/laku-ai/`.

## Before Publishing (Checklist)

- [ ] Replace `hello@lakuai.com` in `index.html` with your real contact email or WhatsApp link.
- [ ] Confirm what counts as one AI "reply" (each AI message sent vs. each patient conversation).
- [ ] Confirm what happens past 2,000 replies (pause, manual add-on, or automatic top-up).
- [ ] Confirm post-month-3 contract terms (month-to-month / auto-renew and notice period).
- [ ] Confirm go-live timeline (X working days after onboarding).
- [ ] Confirm whether custom integration (from RM50) is one-time or monthly.
- [ ] Add PDPA data storage location and access details.
- [ ] Have contract and privacy wording reviewed by a lawyer before signing the first clinic.
