# Easy Move PK

Marketing site for Easy Move PK, packers and movers in Lahore. Content matches the Township office: 0304-4361861, info@easymovepk.com, and the services published on easymovepk.com.

## Stack

- React 19, TypeScript, Vite
- React Router
- RizzUI for buttons, inputs, badges, and the newsletter field
- Ant Design for the quote form widgets, FAQ accordion, and mobile drawer
- Framer Motion for scroll reveal
- Three.js via React Three Fiber for the hero truck
- TanStack Query plus an in-memory cache (mirrored to localStorage)

## Cache

`src/lib/memory-cache.ts` keeps quote drafts, the last quotes, the newsletter email, and site content in a `Map`, then writes that map to `localStorage`. Refreshing the page restores a half-finished quote. The contact page shows hit, miss, and key counts.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
