# Tochukwu Kevin: portfolio

One-page portfolio for Tochukwu Kevin Jacobs, a Nigerian hyperrealist charcoal and graphite artist.

Built with Next.js 16 (App Router), React 19, Lenis smooth scroll and plain CSS.

```bash
npm install
npm run dev
```

## Editing content

All copy, works, process stages and stats live in `src/content/site.ts`.
Images are in `src/assets/` and are imported statically, so Next.js generates blur placeholders for them.
The process video loop is `public/media/process-loop.mp4`.

- Add an email address to `site.email` to show an "Email instead" button next to the Instagram DM button.
- Update `site.url` once the site has its real domain.

## Sections

1. Hero: *Pain of Inaction* under darkness; the cursor is the light (slow drift on touch screens).
2. Selected works with a lightbox carrying each piece's story.
3. Statement on *Pain of Inaction*.
4. Reference vs. drawing: a drag slider over *Elixir of Life*.
5. Process: stage-by-stage viewer for two commissions.
6. Recognition: 2nd Place, 2026 American Art Awards.
7. Commissions: how it works and a call to action.
8. About and stats.
