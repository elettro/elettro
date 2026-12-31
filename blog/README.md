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

## Sub-sections, like MultiCam > How-To
A collection can list `sections` in `COLLECTIONS`. A sheet with `section: "how-to"` then shows under that heading on
the collection page (`/blog/multicam/#how-to`), and in "Latest" and "All one-sheets" like any other.

## Add a case study
Case studies are web pages under `/casestudy/`. Add an entry to `CASE_STUDIES` in `assets/sheets.js`. It shows as a wide
card at the top of `/blog/` and of its collection page (`/blog/multicam/#case-studies`), first in the list first.

## Add a collection
Add it to `COLLECTIONS` in `assets/sheets.js`, copy any collection folder (e.g. `os/`) to the new id,
and change the id, name and tagline in its `index.html`.

## Add a QA test sheet
`/blog/qa/` stacks test checklists by project. They stay out of "Latest" and "All one-sheets",
and the page is noindex and left out of the sitemap.
1. Put `name.jpg` (about 1500 px wide), `name-thumb.jpg` (560 x 700, the top of the sheet) and `name.pdf`
   in `/blog/qa/sheets/<project>/`.
2. Add an entry to `QA.SHEETS` in `assets/sheets.js`. For a new project, also add it to `QA.PROJECTS`.
3. This site and repo are public. Skip any sheet that shows a password, a join code, a scannable
   QR code or private information.

`/blog/01/` is an older Stashbox post and is not part of the library.
