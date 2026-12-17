# Briefing 5W3H — Graphic Design

A clean, interactive web application for creating structured **5W3H creative briefings** for graphic design projects. Built with a three-column layout, real-time A4 document preview, bilingual support (`PT-BR` / `EN`), and one-click export to **PNG** or **PDF**.

## Features

- **5W3H Structured Framework:** 10 organized sections covering Project Context, Client Information, What, Who, Where, When, Why, How, How Much, and Additional Notes.
- **3-Column Dashboard Layout:** Sticky left navigation with scroll spy and completion checkmarks, centered form card, and a right-hand action panel.
- **Live A4 Preview:** Real-time mini document preview that updates as you type.
- **Bilingual Support:** Instant switching between Portuguese (`PT-BR`) and English (`EN`).
- **PNG & PDF Export:**
  - **PNG:** Generates a high-resolution A4-proportioned image with automatic word wrap and dynamic height directly in the browser (HTML5 `<canvas>`).
  - **PDF:** Print-ready layout via `@media print` — hides UI chrome and outputs only the briefing content.
- **Optional Flask Backend:** Includes an `app.py` server with a `/api/generate-png` endpoint using Pillow for server-side image generation.
- **Zero-Build Setup:** Works directly in the browser with no bundler or framework required.

## Project Structure

```text
briefing-5w3h/
├── index.html   # Main application markup
├── style.css    # 3-column layout, responsive styles & print rules
├── main.js      # Form logic, i18n, live preview & Canvas PNG export
└── app.py       # Optional Flask backend (server-side PNG generation)
