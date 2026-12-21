# Elettro One-Sheet Library (elettro.com/blog)

Home base for every Elettro one-sheet, grouped into collections.

- `/blog/` is the hub: collection tiles plus every sheet, filterable.
- `/blog/<collection>/` is one page per collection: `os`, `multicam`, `ar`, `web-dev`, `mall`, `seo-aio`, `niches`.
- `/blog/assets/sheets.js` is the only list to edit. Every page reads from it.
- `/blog/template/` is a printable Letter-size HTML one-sheet to copy for new sheets.

## Add a one-sheet
1. Put the preview image (and PDF if there is one) in the site, e.g. `/blog/os/sheets/`.
2. Add an entry to `SHEETS` in `assets/sheets.js`. A sheet can sit in more than one collection,
   e.g. `collection: ["os", "niches"]`.
3. Each sheet gets a deep link: `/blog/os/#os-hotels` opens it straight away.

## Add a collection
Add it to `COLLECTIONS` in `assets/sheets.js`, copy any collection folder (e.g. `os/`) to the new id,
and change the id, name and tagline in its `index.html`.

`/blog/01/` is an older Stashbox post and is not part of the library.
