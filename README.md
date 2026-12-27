# Datalytika website

This is the Datalytika website. You can change all the text yourself **without touching any code**: every word on the site lives in a few plain text files.

- Live site: https://mantoniou.github.io/datalytika/
- Repository (where you edit): https://github.com/mantoniou/datalytika

## Where each piece of text lives

| What you see on the site | File to open | What to look for |
|---|---|---|
| Logo text in the header | `_config.yml` | `title:` |
| Menu (Home, Products, …) | `_data/navigation.yml` | one entry per menu item |
| Home page – big banner heading and sentence | `index.md` | `hero:` → `title:` and `subtitle:` |
| Home page – the two large blocks (Products, Services) | `index.md` | `blocks:` |
| Home page – the contact strip at the bottom | `index.md` | `contact_strip:` |
| Products page title ("Our Products") and the text under it | `products.md` | `title:` and `intro:` |
| Services page title ("Our Services") and the sentence under it | `services.md` | `title:` and `intro:` |
| Services page – the contact strip at the bottom | `services.md` | `contact_strip:` |
| Services – each service's title, text and picture | `_data/services.yml` | one block per service |
| Products – tiles, headings and all product text | `_data/products.yml` | one block per product |
| Products – boxed "optional service" note | `_data/products.yml` | `extra_service:` in each product |
| Contact page title and sentence | `contact.md` | `title:` and `intro:` |
| Contact email address | `_data/contact.yml` | `email:` (also mentioned in `error_message:`) |
| Contact form – questions, choices, button and messages | `_data/contact.yml` | `form:` |
| Contact page – "What happens next" and "Prefer email?" | `_data/contact.yml` | `next_steps:` and `email_text:` |
| Footer copyright line | `_data/footer.yml` | `copyright:` (`{year}` becomes the current year) |
| Text shown in Google search results | each page's `.md` file | `description:` |

### Editing tips

- Only change text **inside the quotes** `"..."`, or the indented text under a `|` line.
- Keep the spaces at the start of lines exactly as they are. The indentation tells the site how things are grouped.
- If your text itself contains a double quote `"`, write it as `\"` or use a typographic quote `”` instead.
- Formatting inside text:
  - `**bold words**` → **bold words**
  - a line starting with `- ` → a bullet point (leave an empty line before the list)
  - an empty line → a new paragraph

## How to add a service

Open `_data/services.yml`, copy one of the blocks, paste it at the bottom and change the text:

```yaml
- title: "Name of the new service"
  image: "/assets/images/my-new-service.jpg"
  image_alt: "Short description of the picture"
  text: |
    First paragraph of the description, with **some bold words**.

    Second paragraph. A list:

    - First point
    - Second point
```

Services alternate automatically between a white and a light grey background.

## How to add a product

Open `_data/products.yml`, copy a whole product block (from `- id:` down to its `button_url:` line), paste it at the bottom and change the text. The `id` must be one lowercase word without spaces (for example `insightly`). Any part you delete (for example the whole `steps:` list) is simply not shown. The smallest product that works:

```yaml
- id: "newproduct"
  name: "NewProduct"
  tile_image: "/assets/images/product-newproduct-tile.jpg"
  tile_alt: "NewProduct product artwork"
  heading: "NewProduct – Short Tagline"
  screenshot: "/assets/images/product-newproduct-screenshot.png"
  screenshot_alt: "Screenshots of the NewProduct application"
  intro_heading: "One-line summary"
  intro: |
    A short description of the product.
  features:
    - title: "Feature name:"
      text: "What the feature does."
  button_label: "Contact us"
  button_url: "/contact/"
```

## Switching on the contact form

The form sends enquiries to your inbox through [Web3Forms](https://web3forms.com). Until you add a key, the live site shows only your email address; the form is visible only in the local preview.

1. Go to https://web3forms.com, enter `info@datalytika.co` and get an access key (it arrives by email).
2. Open `_data/contact.yml` and paste the key between the quotes of `access_key: ""`.
3. After publishing, send yourself a test enquiry.

The key is not a password; it is meant to be visible on the website.

## Changing an image

All pictures are in `assets/images/`. To swap one, either:

- upload the new file with **exactly the same name** (same file type, e.g. `.svg` for `.svg`), or
- upload it with any name and change the file name in the YAML file listed below. Use this for a different file type, e.g. a `.jpg` instead of an `.svg`.

| Image file | Where it appears | File name is set in | Suggested size for a replacement |
|---|---|---|---|
| `service-consulting.svg` | Services – AI Strategy & Consulting (round) | `_data/services.yml` | square, at least 700 × 700 px |
| `service-solutions.svg` | Services – Custom AI & Data Solutions (round) | `_data/services.yml` | square, at least 700 × 700 px |
| `service-training.svg` | Services – AI & Data Training (round) | `_data/services.yml` | square, at least 700 × 700 px |
| `product-foresight-tile.svg` | Products – Foresight tile at the top | `_data/products.yml` | about 870 × 940 px |
| `product-groupify-tile.svg` | Products – Groupify tile at the top | `_data/products.yml` | about 870 × 940 px |
| `product-retentio-tile.svg` | Products – Retentio tile at the top | `_data/products.yml` | about 870 × 940 px |
| `product-retentio-screenshot.png` | Products – Retentio app screenshots | `_data/products.yml` | about 680 px wide or more |
| `product-docquest-tile.svg` | Products – DocQuest tile at the top | `_data/products.yml` | about 870 × 940 px |
| `product-docquest-screenshot.png` | Products – DocQuest app screenshots | `_data/products.yml` | about 680 px wide or more |
| `product-foresight-screenshot.png` | Products – Foresight app screenshots | `_data/products.yml` | about 680 px wide or more |
| `product-groupify-screenshot.png` | Products – Groupify app screenshots | `_data/products.yml` | about 680 px wide or more |
| `favicon.svg` | Small icon in the browser tab | `_layouts/default.html` | square |

Service images are cropped to a circle by the site, so keep the important part in the middle.

Product tiles: the product name ("FORESIGHT", "GROUPIFY", "RETENTIO", "DOCQUEST") is written on top of the picture by the site itself, so the picture should **not** contain the name.

Always update the matching `..._alt:` text as well: it describes the picture for blind visitors and search engines.

## Editing directly on github.com (easiest)

1. Open the repository on github.com and click the file you want to change (for example `_data/services.yml`).
2. Click the **pencil icon** (Edit this file).
3. Make your change.
4. Click **Commit changes…**, add a short note about what you changed and confirm.
5. After 1–2 minutes the live website updates automatically. You can follow progress in the **Actions** tab.

To upload a new picture, open the `assets/images` folder on github.com, click **Add file → Upload files**, then commit.

## Previewing the site on your own computer (optional)

You need Ruby (on Windows: "Ruby+Devkit 3.3" from rubyinstaller.org). Then, in this folder:

```bash
bundle install
bundle exec jekyll serve --livereload
```

Open http://localhost:4000/ in your browser. The page reloads by itself when you save a file. Press `Ctrl+C` to stop.

## For developers

- Jekyll site built by GitHub Pages (`github-pages` gem); no custom build step.
- Layouts and includes (`_layouts/`, `_includes/`) contain structure only, no page copy.
- Colours, fonts and spacing are CSS custom properties at the top of `assets/css/style.css`.
- Fonts (Archivo Black, Cabin, Montserrat; SIL Open Font License) are self-hosted in `assets/fonts/`, so no requests go to Google.
- `reference/` holds screenshots of the old site. It is excluded from the build and from git, and must never be published.
