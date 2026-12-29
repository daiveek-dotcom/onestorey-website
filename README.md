# One Storey: website template (preview build)

A static, multi-page website for One Storey (architecture and interior design, Bengaluru).
It is plain HTML, CSS and JavaScript with GSAP and Lenis bundled locally, so it can be
hosted anywhere that serves files: GitHub Pages, Netlify, Vercel or the studio's own host.

## View it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening the files directly with `file://` works, but the
browser blocks the self-hosted font, so headings fall back to a system font.)

## Edit it

All copy and project data live in `build/data.mjs`. Page layouts live in `build/build.mjs`.
After editing either one, regenerate the pages:

```bash
node build/build.mjs
```

Styling is in `assets/css/site.css` and every interaction is in `assets/js/site.js`.
To add a project, add an entry to `PROJECTS` in `build/data.mjs`, put its images in
`assets/img/` (a 2000px `name.jpg` and a 900px `name-sm.jpg`), then rebuild.

## What comes from which reference

| Element | Reference | Where |
|---|---|---|
| "Step inside" hero: scroll walks through arched doorways from the exterior into the rooms | Studio Chenille | Home |
| Scroll progress bar, words rising line by line, terracotta wipe reveal on images, magnetic buttons, filtered gallery with lightbox (keyboard and swipe) | Studio Chenille | All pages |
| Numbered Dream / Design / Build process with a sticky image that follows the active step | Studio Chenille | Home |
| Project index (name and location left, wide image right), sticky category bar, list/grid toggle | BIG | Projects |
| Full-screen menu with image previews on hover | BIG | All pages |
| Large statement over an overlapping image row you can drag sideways | Snøhetta | Home |
| Large text lists with a floating image preview and a faded description | Snøhetta | Home, About, menu |
| Journal carousel with arrow buttons; label-left / content-right layout | Snøhetta | Home, all pages |
| Dark founders section with signatures | Alia | Home, About |
| Marquee that reverses with scroll direction | Alia | Home |
| Service tiles with dark overlay and the logo mark drawing itself on hover | Alia | Home |
| Smooth scrolling (Lenis) | Alia | All pages |
| 0–100% preloader with the logo drawing in | Vantara | Home, first visit |
| Project postcards: stamped, postmarked card overlapped by a photo card, both turning as you scroll | Vantara | Home |
| Background colour shifting between sections | Vantara | All pages |
| Founder film with sound toggle | Vantara | Home (placeholder until the film exists) |
| Lighting study: one room in five lighting layers on a 3D stage that tilts with the cursor | New, from the studio's renders | Home |
| Drawing ↔ visualisation slider | New, from the studio's renders | Home, Smoor project |
| Terracotta page transitions; custom cursor with labels | New | All pages |

Every effect respects "reduce motion" settings and touch devices.

## Still needed from the studio

- Official logo file (the stair mark here is drawn as a placeholder)
- Founder names, roles, portraits, signatures and the founder film
- Email, address, hours, Instagram and YouTube links; verified map
- Confirmation of project names, locations, scope and the draft brief/approach copy
  (projects marked DRAFT in `build/data.mjs`)
- Imagery for the Purushotham and Himanshu residences and an architecture project
- Answers to the two open FAQ questions (renovations; work outside Bengaluru)
- Final journal articles (current text is a draft written from the framework outline)

## Before going live

- Connect the enquiry forms to a form service or email endpoint (see the comment in
  `assets/js/site.js`, "enquiry forms"); right now they only validate and go to the
  thank-you page.
- Remove `<meta name="robots" content="noindex">` from `build/build.mjs` and rebuild.
- Most interior images are visualisations and are labelled as such; replace them with
  photography as projects complete.
