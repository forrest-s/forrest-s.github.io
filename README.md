# Forrest's portfolio

My software engineering portfolio, with my projects, experience and resume.

**[forrest-s.github.io](https://forrest-s.github.io)**

[![The home page, with misty evergreen trees behind the title](static/images/share-preview.jpg)](https://forrest-s.github.io)

## Built with

- [SvelteKit](https://kit.svelte.dev/), exported as a static site
- [Tailwind CSS](https://tailwindcss.com/)
- [Formspree](https://formspree.io/) for the contact form
- GitHub Pages for hosting

The resume is a web page, and every build turns it into the PDF download, so the
two always match.

## Run it locally

You need [Node.js](https://nodejs.org/), plus Chrome or Edge to make the resume
PDF.

```
npm install
npm run dev
```

Then open the address it prints, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally and updates it as you edit |
| `npm run resume` | Makes the resume PDF only |
| `npm run build` | Makes the resume PDF and the finished site, in `build/` |
| `npm run preview` | Shows the finished site from the last build |
| `npm run gh-pages` | Builds the site and publishes it |

Stop `npm run dev` before building. A build can break the running dev server
until it's restarted.

## Where things are

| To change | Edit |
| --- | --- |
| Projects and text on the home page | `src/routes/+page.server.js` |
| Resume | `static/resume.html` |
| Title and link preview | `src/app.html` |
| Colors and fonts | `tailwind.config.cjs` |
| Layout and components | `src/routes/` and `src/lib/components/` |

## Publish

Merging to `main` doesn't update the live site. From an up-to-date `main`, run:

```
npm run gh-pages
```

This pushes the finished site to the `gh-pages` branch, which GitHub Pages serves.
The build prints a warning if the resume no longer fits on one page.
