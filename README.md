# Atlas of Letters

A map of world literature. Browse 232 writers through time, across 9 eras, and through language, across 16 languages. Every writer, era and language has its own page, 263 pages in total.

## Overview

Atlas of Letters is a static website built with Astro. All of its content lives in plain-text data files, so adding a writer needs no code. The site is a dark-themed reading experience with a colour for each era, native scripts used as decoration, and a "river of time" timeline on the home page.

## Features

- **Writer pages:** identity, life, works, a reading guide, ideas and style, connections, their world and legacy, plus a quote, a fun fact and where to start.
- **Era pages:** 9 eras from the ancient world to the contemporary, each with its own colour, overview and writers.
- **Language pages:** 16 languages, each with its native script, background and writers.
- **River of time:** a draggable timeline on the home page.
- **Writer of the day:** one writer featured on the home page each day, cycling through all of them.
- **Search and filters:** find writers by name, language, era or sort order, with state kept in the URL.
- **Connections:** influences link both ways between writers automatically.
- **Data checks:** a validation script catches broken data before a build.

## Tech stack

- [Astro](https://astro.build) (static output)
- Plain CSS design system, with no UI framework
- Fonts: Cormorant Garamond and Inter via Fontsource
- No database and no runtime backend

## Project structure

```
src/
  data/
    writers/        one text file per language (french.txt, english.txt, ...)
    eras.js         the 9 eras, colours and overviews
    languages.js    the 16 languages and their scripts
    atlas.js        parses the text files and builds the site data
  components/       Plate, River, WriterCard, EraCard, LangCard, Arrow
  layouts/          Base layout (nav, footer, metadata)
  pages/            home, eras, languages, writers, about, 404
  styles/           global.css
  site.js           site name and tagline
public/
  portraits/        optional writer photos
scripts/
  check.mjs         validates the writer data
```

## Getting started

Requires Node.js 18 or newer.

```
npm install
npm run dev        # development server at http://localhost:4321
npm run check      # validate the writer data
npm run build      # check the data, then build to dist/
npm run preview    # serve the production build locally
```

## Adding or editing a writer

Writers live in `src/data/writers/<language>.txt`, for example `french.txt`. A second file such as `french-2.txt` also counts as French. Copy any existing block and edit it:

```
== id
name: Display name
native: Name in native script
span: 1821 1880
place: Birth place > Death place
era: realism
intro: One-line hook.
bio: Paragraph one. // Paragraph two.
works: Title (year) :: note | Title (year) :: note
after: ids or names of influences
before: ids or names of those influenced
```

Format notes:

- `span` is birth and death year. Use `~` for circa, `-` or `?` for unknown, and negative numbers for BCE. A writer with no death year and a birth after 1900 counts as living.
- `era` is one of: ancient, medieval, renaissance, enlightenment, romanticism, realism, modernism, postwar, contemporary.
- Lowercase words in `after` and `before` that match another writer's id become links, in both directions. Anything else, such as a capitalised name, stays plain text.
- Every work needs a year in brackets.
- Run `npm run check` to list any mistakes.

## Portraits

Writer pages show a designed nameplate by default. To use a photo, add a file named after the writer's id to `public/portraits/`, for example `kafka.jpg`. JPG, PNG and WebP all work. Keep each image under about 500 KB.

## Configuration

The site name, tagline and description are in `src/site.js`.

## Content and accuracy

The writer data was written from general knowledge and is being checked against Wikipedia in batches. Dates for ancient and medieval writers are approximate and marked with `~`. Corrections are welcome.

## Roadmap

- More works per writer
- Real portraits with credits
- More writers, especially for the Renaissance, Enlightenment and Contemporary eras
- More languages, such as Polish, Turkish, Korean, Hebrew and African languages
- Reading paths that follow chains of influence

## License

All rights reserved. Add a license before sharing the code.
