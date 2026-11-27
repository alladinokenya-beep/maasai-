# The Maasai — Living Heritage

An illustrated, single-page introduction to the Maasai people of Kenya and Tanzania:
culture, cattle, beadwork, age sets, history, land and life today.

Built with plain **HTML, CSS and JavaScript** — no framework, no build step, no tracking.
Ready to upload to GitHub and publish with GitHub Pages.

![Preview of the Maasai — Living Heritage website](assets/images/og-cover.jpg)

## What’s inside

- **Editorial design** — custom type, a deep earth palette and original beadwork-inspired
  graphics.
- **Long-form story** — who the Maasai are, where they live, and why popular images are
  incomplete.
- **Schematic locator map** — Kenya and Tanzania with selected Maasai areas, built from
  Natural Earth data.
- **Culture section** — enkang homesteads, cattle, age sets, beadwork, adumu, language and
  faith, written with care and nuance.
- **History timeline** — from pre-colonial pastoral life to land loss, group ranches,
  devolution and the present.
- **Photo gallery** — eight images with an accessible lightbox, captions and full credits.
- **“Visit with respect”** — practical guidance for travellers and learners.
- **Sources** — links to reportage, statistics and Maasai-led organisations, plus a note on
  representation.
- **Responsive** — designed for desktop, tablet and mobile.
- **Accessible** — semantic landmarks, skip link, visible focus states, keyboard-operable
  gallery, reduced-motion support and descriptive alt text.
- **Fast** — optimised WebP images, lazy loading below the fold, system-font fallbacks and
  no JavaScript dependencies.

## Project structure

```text
.
├── index.html                  # the whole site
├── favicon.svg
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── images/                 # optimised WebP photos + social preview
├── CREDITS.md                  # photo attribution and licences
├── CONTENT-LICENSE.md          # CC BY 4.0 for the original text
├── LICENSE                     # MIT for the code
├── .gitignore
└── .nojekyll                   # tells GitHub Pages to serve files as-is
```

`index.html` must stay at the **repository root** for GitHub Pages to find it.

## Run it locally

No install or build is required.

```bash
# from this folder
python -m http.server 8000
```

Then open <http://localhost:8000>.

You can also double-click `index.html`, but a local server is recommended so that fonts and
relative asset paths behave exactly as they will online.

## Publish to GitHub Pages

### Option A — GitHub website (easiest)

1. Create a new public repository, for example `maasai-website`.
2. On the repository page, choose **Add file → Upload files**.
3. Drag in the **contents** of this folder — `index.html`, `assets/`, `README.md`, etc. —
   not the folder itself.
4. Commit the files.
5. Go to **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/ (root)**, then **Save**.
8. Wait a minute. Your site will appear at
   `https://YOUR-USERNAME.github.io/maasai-website/`.

### Option B — command line

Create an empty repository on GitHub first (do not add a README there), then run:

```bash
git init
git add .
git commit -m "Initial commit: Maasai living heritage website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/maasai-website.git
git push -u origin main
```

Then enable Pages under **Settings → Pages** as above. Every push to `main` redeploys the
site.

### Using a custom domain

Add a `CNAME` file at the repo root containing your domain (for example
`maasai.example.org`), then configure the DNS records with your domain provider. GitHub’s
documentation covers the exact records.

## Customising the site

### Colours and type

Edit the custom properties at the top of `assets/css/styles.css`:

```css
:root {
  --ink: #1c1712;
  --paper: #f7f0e5;
  --clay: #b8442f;
  --ochre: #d99a2b;
  --blue: #2f5f86;
  --display: "Fraunces", Georgia, serif;
  --body: "Manrope", system-ui, sans-serif;
}
```

### Text

All copy is in `index.html`, grouped by section with HTML comments (`<!-- HERO -->`,
`<!-- STORY -->`, etc.). Population figures, historical dates and contested claims are
deliberately sourced; update the source notes if you change them.

### Images

Replace files in `assets/images/` and update the matching `srcset` and `sizes` attributes in
`index.html`. Keep images compressed as WebP or AVIF, and preserve the width/height
attributes to avoid layout shift. Add new credits to `CREDITS.md` before publishing.

### Before you publish

- Update the `<title>`, meta description, Open Graph text and `og-cover.jpg` if you change
  the site’s purpose.
- Add an absolute `og:image` URL once you know your domain (some social platforms do not
  resolve relative paths).
- Check that all external links still work.
- Re-read the representation note and sources. If you add Maasai contributors, name and
  credit them.

## Privacy and performance

- No cookies, analytics, tracking pixels or third-party JavaScript.
- Fonts are loaded from Google Fonts. For a fully self-contained build, download the font
  files and self-host them; Google Fonts is the only third-party request.
- Total image weight is about **5 MB** across all sizes; the hero is under 300 KB and the
  gallery is lazy-loaded.
- The layout uses CSS Grid, `clamp()` and custom properties. It degrades gracefully in
  older browsers; the site remains readable without JavaScript.

## Licences

| What | Licence |
| --- | --- |
| Code (HTML structure, CSS, JavaScript) | [MIT](LICENSE) |
| Original written text | [CC BY 4.0](CONTENT-LICENSE.md) |
| Photographs | Original licences, listed in [CREDITS.md](CREDITS.md) |
| Map outlines | Natural Earth, public domain |
| Fonts | SIL Open Font License, via Google Fonts |

The photographs are **not** covered by the MIT or CC BY 4.0 licences for the code and text.
Keep the credits with the images if you reuse them.

## Sources and further reading

The site links to these directly; they are repeated here for contributors:

- National Geographic, [“Beyond what tourists see, a rich Maasai culture with many challenges”](https://www.nationalgeographic.com/magazine/article/beyond-what-tourists-see-a-rich-maasai-culture-with-many-challenges-feature) (2021)
- [Maasai people](https://en.wikipedia.org/wiki/Maasai_people) — overview and population figures; follow its citations for primary sources
- [Kenya National Bureau of Statistics](https://www.knbs.or.ke/) — 2019 Kenya Population and Housing Census
- [Minority Rights Group — Maasai](https://minorityrights.org/communities/maasai/)
- [Maasai Association](https://www.maasai-association.org/)
- [Ujamaa Community Resource Team](https://www.ujamaa-crt.org/)
- [Pastoral Women’s Council](https://pastoralwomenscouncil.org/)
- [Maasai Wilderness Conservation Trust](https://www.maasaiwilderness.org/)
- Thomas Spear & Richard Waller (eds.), *Being Maasai: Ethnicity and Identity in East Africa* (James Currey, 1993)
- Paul Spencer, *The Maasai of Matapato: A Study of Rituals of Rebellion* (Routledge, 1988)

## A note on representation

This is an independent educational project. It does not speak for Maasai communities, and
no single page can represent them. Practices, names and meanings vary by place and family.
Corrections, additional sources and offers to contribute are welcome — please open an issue
or pull request.

If you are Maasai and would like to add your perspective, correct a caption, or replace an
image, that contribution should take priority over the current text.
# maasai-
# maasai-
# maasai-
