# Fieldnotes

Fieldnotes is a small personal blogging and note-taking app. Write short posts,
keep them in your browser, and remove them when you no longer need them.

## Features

- Create and browse posts on the **Your notes** page.
- Keep posts in browser `localStorage`; they remain available on the same
  browser and device after refreshing.
- Delete posts you no longer want to keep.
- Use the responsive interface on desktop or mobile.

Posts are stored locally in the browser, not in a shared account or remote
database. Clearing the browser's site data will remove saved posts.

## Getting started

You need Node.js and [pnpm](https://pnpm.io/) installed.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

## Pages

- `/` — Fieldnotes introduction and a link to start writing.
- `/input` — Create posts, view saved posts, and delete them.

## Development

```bash
pnpm lint
pnpm build
```

## Built with

- [Next.js](https://nextjs.org/) App Router and React
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components
- [Lucide](https://lucide.dev/) icons
