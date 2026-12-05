# Polymathric Website

Bare-bones static website for **Polymathric** (custom AI agents for businesses) and its first product, **Laku AI** (managed AI receptionist for clinics).

Zero dependencies and no build step — ready to host directly on GitHub Pages.

## Files

- `index.html` — Polymathric company homepage
- `laku-ai.html` — Laku AI product page (features, safety, managed operations, onboarding, pricing, ROI estimator)
- `styles.css` — Shared responsive stylesheet
- `script.js` — Mobile nav toggle and interactive ROI break-even estimator
- `.nojekyll` — Tells GitHub Pages to serve static files directly

## Hosting on GitHub Pages

1. Initialize a Git repository and push this folder to a GitHub repository named `polymathric` (or `<your-username>.github.io`).
   ```bash
   git init
   git add .
   git commit -m "Initial Polymathric website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/polymathric.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then click **Save**.
5. Your site will be live at `https://<your-username>.github.io/polymathric/`.

## Before Publishing (Checklist)

- [ ] Replace `hello@polymathric.com` in `index.html` and `laku-ai.html` with your real contact email or WhatsApp link.
- [ ] Confirm what counts as one AI "reply" (each AI message sent vs. each patient conversation).
- [ ] Confirm what happens past 2,000 replies (pause, manual add-on, or automatic top-up).
- [ ] Confirm post-month-3 contract terms (month-to-month / auto-renew and notice period).
- [ ] Confirm go-live timeline (X working days after onboarding).
- [ ] Confirm whether custom integration (from RM50) is one-time or monthly.
- [ ] Add PDPA data storage location and access details.
- [ ] Have contract and privacy wording reviewed by a lawyer before signing the first clinic.
