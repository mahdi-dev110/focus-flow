# Focus-flow

<img width="1351" height="676" alt="image" src="https://github.com/user-attachments/assets/8593f70e-5b2a-4b7a-be98-6c249300fdf8" />


A clean, minimalist productivity landing page built with Next.js App Router — designed to showcase a focus-timer product with a polished marketing site, working auth UI, and full light/dark theming.

## Features

- **Hero section** with animated dashboard mockup and live chart
- **Interactive Focus Timer** — start, pause, resume, and complete sessions
- **Feature showcase** — task management, focus sessions, and progress tracking previews
- **How It Works** — 3-step onboarding walkthrough with custom SVG icons
- **Pricing tiers** — Free / Pro / Team plans
- **Testimonials carousel** with rotating user stories and stats
- **Searchable FAQ** with a chat-style Q&A interface
- **Auth pages** — combined login/signup with animated toggle
- **Custom loading skeletons** for both marketing and auth routes
- **Custom error boundary** with a branded illustration
- **Light/dark theme toggle** with custom accent color picker (persisted via localStorage)
- Fully responsive across desktop, tablet, and mobile

## Tech Stack

- **Framework:** Next.js (App Router)
- **UI Library:** React
- **State Management:** Redux Toolkit (theme state)
- **Styling:** CSS Modules with a global CSS custom-property token system
- **Icons/Graphics:** Hand-built inline SVG

## Project Structure

```
app/
  (auth)/           # Login/signup route group
  (website)/         # Marketing site route group
  error.js            # Global error boundary
  global.css          # Design tokens (colors, spacing, fonts)
components/          # All UI components + co-located CSS Modules.
lib/
  features/Theme/     # Redux theme slice
  store.js             # Redux store config
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Theming

Theme tokens (`--primary`, `--background`, `--surface`, `--text`, etc.) live in `app/global.css`. Users can toggle dark mode and pick a custom accent color from the navbar — preferences persist in `localStorage`.

## Author

**Syed Muntazir Mahdi Shah**

- GitHub: [@mahdi-dev110](https://github.com/mahdi-dev110)
- LinkedIn: [linkedin.com/in/mahdi-dev110](https://linkedin.com/in/mahdi-dev110)
- Instagram: [@mahdi.dev110](https://instagram.com/mahdi.dev110)
- Portfolio: [mahdi-porfolio.pages.dev](https://mahdi-porfolio.pages.dev)


## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

© 2026 Syed Muntazir Mahdi Shah
