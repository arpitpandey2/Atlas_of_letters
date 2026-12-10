# Atlas of Letters

A map of world literature: 232 writers, 9 eras, 16 languages. Every writer, era and language has its own page (263 pages). Built with Astro, fully static.

## Run it
```
npm install
npm run dev      # http://localhost:4321
npm run build    # checks the data, then builds to dist/
```

## Deploy free on Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com choose Add New > Project, import the repo.
3. Vercel detects Astro. Build command `npm run build`, output `dist`. Click Deploy.

(Netlify and Cloudflare Pages work the same way.)

## Add or edit a writer
Writers live in `src/data/writers/<language>.txt` (for example `french.txt`; `french-2.txt` also counts as French). Copy any block:

```
== id
name: Display name
native: Name in native script
span: 1821 1880          (~ circa, - unknown, negative = BCE; no death year = living)
place: Birth place > Death place
era: realism             (ancient medieval renaissance enlightenment romanticism realism modernism postwar contemporary)
intro: One-line hook.
bio: Paragraph one. // Paragraph two.
works: Title (year) :: note | Title (year) :: note
after: ids or names of influences
before: ids or names of those influenced
```
Lowercase ids that match another writer become links, both ways. Anything capitalised stays plain text. `npm run check` lists any mistakes.

## Portraits
Drop `<id>.jpg` (or png/webp) into `public/portraits/`. Without one, a designed nameplate is shown.

## Rename the site
Edit `src/site.js`.

Content was written from general knowledge. Please fact-check before publishing, especially dates for ancient writers.
