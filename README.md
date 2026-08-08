<div align="center">

# ✦ Preact Form Signature Consent

**An electronic consent flow with a readable agreement, granular acknowledgements, canvas signature, local drafts, and audit receipt.**

![Preact](https://img.shields.io/badge/Preact-10-673ab8?style=for-the-badge&logo=preact&logoColor=ffffff)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?style=for-the-badge&logo=typescript&logoColor=ffffff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=ffffff)
![E Signature](https://img.shields.io/badge/E_Signature-Template-5D7B52?style=for-the-badge)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

</div>

---

## ✨ Highlights

- **Agreement Reader:** Presents a versioned, scrollable sample agreement in a dedicated read-only panel.
- **Signer Identity:** Collects legal name, work email, and role before execution.
- **Granular Consent:** Requires separate authority, privacy, and electronic-record acknowledgements.
- **Canvas Signature:** Uses Signature Pad with pointer and touch support, responsive scaling, and clear action.
- **Intent Confirmation:** Separates drawn signature from the final electronic-signing statement.
- **Privacy-Aware Drafts:** Persists signer fields and acknowledgements while deliberately excluding signature pixels.
- **Audit Receipt:** Returns an envelope ID and timestamp and exports a structured JSON receipt.
- **Responsive Signing:** Stacks the agreement and signing panel safely while preserving a productive desktop review layout.

## 🧱 Project Structure

```text
public/
`-- favicon.svg
src/
|-- app.tsx
|-- index.css
|-- main.tsx
|-- components/
|   |-- agreement-panel.tsx
|   `-- signature-canvas.tsx
|-- domain/
|   `-- consent.ts
`-- services/
    `-- mock-consent-api.ts
```

## 🛠️ Tech Stack

- Preact 10 with Vite 8
- TypeScript 6
- Tailwind CSS 4
- Prettier 3
- `idb-keyval`
- Signature Pad
- Zod
- `lucide-preact`

## 📦 Included Demo Data

- A versioned seven-clause professional-services agreement is included as clearly labeled sample text.
- Draw directly on the canvas with a mouse, pen, or touch input and clear it without resetting other fields.
- The downloaded receipt includes envelope metadata and acknowledgements, not the raw signature image.

All people, organizations, records, identifiers, prices, and responses are synthetic and remain in the browser unless a mock submission is triggered.

## 🚀 Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## 🔌 Extension Notes & Nuances

- This is an interaction template, not a legal-signature platform or legal advice.
- Production execution needs signer authentication, document hashing, tamper-evident storage, complete audit events, and jurisdiction review.
- The signature canvas is intentionally not persisted to IndexedDB to reduce accidental exposure of biometric-like data.
- Mock calls include visible latency so loading, disabled, success, and failure states can be tested before connecting a real API.
- Replace functions in `src/services/` with your HTTP client while preserving the domain contracts used by the UI.
- The interface is responsive on mobile and desktop; dense review panels intentionally make fuller use of desktop space.
- Treat this repository as a reference template and complete product-specific accessibility, privacy, security, and policy review before production use.

## 🧪 Build & Checks

```bash
npm run format:check
npm run build
npm run preview
npm audit --omit=dev
```

## 🌐 Vercel Deployment

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

## 📄 License

MIT License. See [LICENSE](./LICENSE).
