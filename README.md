# amdorchak.top — portfolio

Front-end-only React portfolio. Static build, no backend, served by the Apache2
reverse proxy that already fronts `orca.amdorchak.top` and `cook.amdorchak.top`.

**Stack:** Vite · React 18 · TypeScript · Tailwind CSS · React Router 7

---

## Running it

There is no Node.js on the Windows host — the whole toolchain lives in a
container, so Docker Desktop is the only prerequisite.

Start the dev server with hot module reload:

```bash
docker compose up dev
```

Then open <http://localhost:5173>. Edits to `src/` reload in the browser
immediately. Vite polls for file changes (see `vite.config.ts`) because Windows
bind mounts do not forward filesystem events into a Linux container.

Produce a production build in `./dist`:

```bash
docker compose run --rm build
```

Get a shell in the toolchain — for `npm add`, `npm run lint`, or anything else:

```bash
docker compose run --rm shell
```

`node_modules` lives in a named Docker volume, not in the project folder. That
keeps Linux-native binaries out of the Windows tree and stops OneDrive from
trying to sync tens of thousands of files. It also means the folder will look
like it has no dependencies installed from the host side — that is expected.

---

## Where the content lives

All copy is typed data, not JSX. To change what the site says, edit these three
files and nothing else:

| File | Contents |
| --- | --- |
| `src/data/site.ts` | Name, tagline, intro, status line, contact links |
| `src/data/projects.ts` | Every project — case studies, stacks, highlights |
| `src/data/resume.ts` | Experience, education, certifications, skills, leadership |

Adding a project is one object literal in `projects.ts`. Set `tier: "flagship"`
to get a full case-study page at `/projects/<slug>`, or `tier: "secondary"` for
a compact card on the homepage.

### Adding screenshots

Drop image files in `src/assets/projects/`, then import and attach them to a
project's `screenshots` array:

```ts
import orcaMap from "@/assets/projects/orca-map.webp";

screenshots: [
  {
    src: orcaMap,
    alt: "Leaflet map of the Puget Sound with predicted presence zones shaded",
    caption: "48-hour presence predictions by zone.",
  },
],
```

The first screenshot doubles as the project card's cover image. Importing
through `@/assets` (rather than `public/`) means Vite hashes the file, so it can
be cached permanently.

---

## Deploying

See [`deploy/README.md`](deploy/README.md).
