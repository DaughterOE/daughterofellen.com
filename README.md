# Daughter of Ellen

Website for Daughter of Ellen — Africa's growing movement for neurodivergence and persons with disabilities.

## Tech Stack

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Local Development

Requires Node.js & npm (install with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating)).

```sh
# Install dependencies
npm install

# Start the dev server
npm run dev
```

## Build

```sh
npm run build
```

## Independent hosting and direct links

Deploy the Vite output directory, `dist`, with a history fallback: unknown browser navigation paths must serve `index.html` with status 200. Keep real asset requests unchanged. The existing React router handles page matching and the branded missing-page view.

Netlify uses `/* /index.html 200` in its redirects configuration. Vercel requires its equivalent SPA rewrite. These are host-specific settings, not a fix for the current preview, whose direct routes already work. Verify `/partner`, `/contact`, `/founder`, `/events` and `/accessibility` directly and after refresh on the actual independent host.

See `rebrand-verification.md` for the December 2026 rebrand scope, completed checks and remaining manual review.
