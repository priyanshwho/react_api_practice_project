# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  # Random Users UI

  A modern, responsive React + TypeScript app that fetches and displays random user profiles from the Free API.

  Live data source
  - API: https://api.freeapi.app/api/v1/public/randomusers

  Core features
  - Responsive profile cards: picture, full name, email, phone, gender, country, age
  - Loading skeletons while fetching
  - Error handling with retry
  - Favorites/bookmarks persisted to `localStorage` (toasts are deduplicated)
  - Modal with full user details
  - Load-more pagination
  - Dark / Light theme toggle (preference persisted)

  Tech stack
  - React 19 + TypeScript
  - Vite
  - Tailwind CSS
  - Framer Motion
  - Lucide React (icons)
  - react-hot-toast

  Getting started

  Prerequisites: Node 18+ and npm

  Install dependencies:

  ```bash
  npm install
  ```

  Run dev server:

  ```bash
  npm run dev
  ```

  Build for production:

  ```bash
  npm run build
  ```

  Preview production build:

  ```bash
  npm run preview
  ```

  Key files
  - [src/pages/RandomUsersPage.tsx](src/pages/RandomUsersPage.tsx) — main page and layout
  - [src/components/UserCard.tsx](src/components/UserCard.tsx) — profile card component
  - [src/components/UserModal.tsx](src/components/UserModal.tsx) — modal for full details
  - [src/components/UserSkeleton.tsx](src/components/UserSkeleton.tsx) — loading skeleton
  - [src/hooks/useRandomUsers.ts](src/hooks/useRandomUsers.ts) — data fetching + paging
  - [src/utils/randomUsers.ts](src/utils/randomUsers.ts) — API types and normalization
  - [src/utils/theme.ts](src/utils/theme.ts) — theme persistence and toggling
  - [src/index.css](src/index.css) — Tailwind + custom CSS variables and glass styles

  Notes
  - Favorites are stored under the `random-users-ui-favorites` key in `localStorage`.
  - The current build intentionally removes client-side search and filtering UI (simplified hero/overview).

  Contributing
  - Open an issue or create a PR. Run `npm run build` before submitting changes.

  License
  - MIT (add a `LICENSE` file if you want to publish)
