# CLAUDE.md

## Project overview

This repository holds a static website that recreates the owner's old site. It is published with **GitHub Pages**.

The site has four pages:

| Page     | URL            | Source file         |
|----------|----------------|---------------------|
| Home     | `/`            | `index.md`          |
| Products | `/products/`   | `products.md`       |
| Services | `/services/`   | `services.md`       |
| Contact  | `/contact/`    | `contact.md`        |

Screenshots of the old site are in `./reference/` (PNG files). **They show what the site should look like and are the source of its text.**

## Main goal: text that is easy to edit

The owner must be able to change or add text **without touching HTML or CSS**. This rule matters more than anything else in this file.

- All page copy goes in Markdown files (`*.md`) or YAML data files (`_data/*.yml`).
- Layouts and includes (`_layouts/`, `_includes/`) hold **structure only**. They never contain hard-coded copy, apart from things like `aria-label`s.
- Repeating items (product cards, service cards, nav links, contact details, footer text) go in `_data/` YAML files. Adding an item should mean adding a few lines to a list.
- After any change, check that a non-developer could edit the text by opening one obvious file.

## Tech stack

- **Jekyll**, built by GitHub Pages itself (no custom build step or Actions workflow unless one is needed).
- Plain HTML templates (Liquid), one hand-written CSS file (`assets/css/style.css`), and only a little vanilla JS where it's needed (for example, the mobile menu).
- No CSS frameworks, no npm and no bundlers unless the owner asks for them.
- Stick to plugins that GitHub Pages supports (for example `jekyll-seo-tag` and `jekyll-sitemap`).

## Directory structure

```
.
├── CLAUDE.md
├── README.md              # How to edit content and publish (for the owner)
├── _config.yml            # Site title, description, baseurl, plugins
├── Gemfile                # github-pages gem, for local preview
├── _data/
│   ├── navigation.yml     # Menu items
│   ├── products.yml       # Product cards: name, description, image, price, etc.
│   ├── services.yml       # Service cards
│   ├── contact.yml        # Address, phone, email, opening hours, social links
│   └── footer.yml         # Footer text and links
├── _includes/
│   ├── header.html
│   ├── footer.html
│   ├── card.html          # Reusable card for products/services
│   └── hero.html
├── _layouts/
│   ├── default.html       # HTML shell, header, footer
│   └── page.html          # Standard inner page
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── images/            # Logos, photos, icons used on the site
├── index.md
├── products.md
├── services.md
├── contact.md
└── reference/             # Screenshots of the old site. Never publish these.
```

Exclude `reference/`, `README.md` and `CLAUDE.md` from the build in `_config.yml`.

## Workflow for recreating the site

1. **Study the screenshots first.** Open every PNG in `./reference/` and work out which page each one shows. Before you write any code, write a short inventory covering:
   - the sections on each page, from top to bottom
   - the colours (approximate hex values), fonts (closest Google Font or system stack), spacing and the overall layout grid
   - the shared parts: header, nav, footer, buttons and cards
2. **Copy the text exactly.** Put all visible text from the screenshots into the Markdown and YAML files word for word. Don't rewrite, summarise or "improve" it. If something can't be read, write `TODO: unreadable in screenshot` and list it in your summary.
3. **Images.** You can't get the real images out of the screenshots, so use clearly named placeholders in `assets/images/` (for example `hero-placeholder.jpg`, or a neutral SVG of the right aspect ratio). Record every placeholder in README.md so the owner can swap in the real files.
4. **Build the shared parts first** (layout, header, footer, CSS variables for colours and fonts), then each page.
5. **Compare with the reference.** If Playwright or a headless browser is available, take screenshots of each built page at desktop width (1440px) and mobile width (390px) and compare them with the PNGs. Fix anything that's clearly different. Aim for a close match, not a pixel-perfect one.

## Design and code standards

- Mobile-first and responsive. The site must work from 360px up to wide desktop screens, even if the old site wasn't responsive.
- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`), with one `h1` per page and headings in a logical order.
- Accessibility: alt text on all images (taken from the YAML/Markdown), enough colour contrast, visible focus styles, and a keyboard-usable nav.
- Keep colours, fonts and spacing as CSS custom properties in `:root` so the look can be changed in one place.
- Build all internal links and asset paths with `{{ '/path/' | relative_url }}` so the site works on both `username.github.io/repo-name/` and a custom domain.
- Set a page title and meta description for each page in its front matter.

## Contact page

GitHub Pages can't process forms on its own. **Ask the owner before building the form** which option they want:
- a form service such as Formspree, Web3Forms or Getform (the form's `action` URL goes in `_config.yml` or `_data/contact.yml`)
- a `mailto:` link only
- no form, just the contact details

Whichever they choose, the contact details (email, phone, address, map link) come from `_data/contact.yml`.

## Local preview and publishing

Local preview:
```bash
bundle install
bundle exec jekyll serve --livereload
# open http://localhost:4000/<baseurl>/
```

Publishing:
1. Push to the `main` branch of the GitHub repository.
2. In the repository, go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Set `baseurl` in `_config.yml` to `/repo-name`, or to `""` if you're using a custom domain or a `username.github.io` repository.
4. Custom domain (optional): add a `CNAME` file containing the domain and configure DNS.

Don't push, create repositories or change GitHub settings without the owner's confirmation.

## README.md (for the owner)

Create and maintain a short, non-technical README.md that covers:
- **Where each piece of text lives** (a table such as "Home page hero text → `index.md`, front matter `hero:`").
- How to add a product or service (show a YAML snippet to copy).
- How to replace placeholder images.
- How to edit text directly on github.com (pencil icon → commit), which republishes the site automatically in a minute or two.
- How to preview the site locally (optional).

## Things you must not do

- Don't put page copy inside `_layouts/` or `_includes/`.
- Don't invent content such as products, prices, testimonials or contact details. Use only what's in the screenshots or what the owner provides.
- Don't publish anything from `reference/`.
- Don't add tracking or analytics scripts without the owner asking for them.
- Don't add dependencies that GitHub Pages can't build natively without asking first.

## Definition of done

- All four pages exist, link to each other through a shared nav, and look close to the reference screenshots on desktop.
- The site is usable on mobile.
- All text is editable from `.md` or `_data/*.yml` files.
- `bundle exec jekyll build` runs without errors or warnings.
- README.md explains how to edit and publish.
- Give a final summary that lists any `TODO`s, placeholder images and open questions (for example, how the contact form should work).
