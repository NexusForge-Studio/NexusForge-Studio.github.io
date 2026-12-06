# NexusForge Studio — static print-farm storefront

A fast, backend-free storefront for a made-to-order FDM print studio. Product
browsing, variants, a saved cart and an order-request flow (email / WhatsApp)
all run in the browser — no server, no payment provider, no build step.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Home — hero, categories, featured objects, process, reviews |
| `shop.html` | Collection with category filters, search and sort |
| `product.html?p=<slug>` | Product detail: gallery, variants, price, related items |
| `cart.html` | Order request: review lines, delivery/contact, send email or WhatsApp |
| `about.html` | Studio story and process |
| `contact.html` | Contact form (mailto) and quick links |
| `faq.html` | Ordering, shipping, materials, returns, custom work |
| `privacy.html` | Privacy policy |
| `404.html` | Not-found page |

## How ordering works

There is no checkout and no payment. A cart is stored in your visitors' browser
(`localStorage`, key `NexusForge Studio:cart:v1`). On `cart.html` the order is turned into
a pre-filled email or WhatsApp message; you reply with availability, shipping
and an invoice. The cart is not cleared automatically, so it survives reloads
and return visits.

## Structure

```
.
├── index.html … 404.html      # pages at the root (relative links work on any host)
├── assets/
│   ├── css/
│   │   ├── tokens.css         # palette, type, spacing, motion tokens
│   │   ├── base.css           # reset, typography, reveal + fixed-header offset
│   │   ├── components.css     # buttons, cards, variants, forms, chips, grids
│   │   ├── layout.css         # header, menus, cart drawer, search, footer
│   │   ├── home.css           # home page only
│   │   ├── shop.css           # shop page only
│   │   ├── product.css        # product page only
│   │   ├── cart.css           # order request page only
│   │   └── pages.css          # about, contact, FAQ, privacy, 404
│   ├── js/
│   │   ├── config.js          # brand, contact, currency, shipping — edit this first
│   │   ├── utils.js           # helpers, money formatting, icons
│   │   ├── data/products.js   # the whole catalogue
│   │   ├── i18n.js            # EN/BG engine + chrome copy, `data-i18n` bindings
│   │   ├── data/i18n-pages.js # Bulgarian page copy (home, shop, cart, about…)
│   │   ├── data/i18n-products.js # Bulgarian catalogue overlay
│   │   ├── cart.js            # variant + localStorage cart logic
│   │   ├── components.js      # product card / rating / option markup
│   │   ├── ui.js              # shared header, footer, drawer, search, reveals
│   │   ├── home.js, shop.js, product.js, cart-page.js, contact.js
│   └── img/                   # product + editorial SVG artwork
├── .nojekyll                  # serve assets starting with _ on GitHub Pages
├── robots.txt
└── sitemap.xml
```

## Customise

- **Brand, contact, currency, shipping** → `assets/js/config.js`
- **Products, prices, options, reviews** → `assets/js/data/products.js`
- **Bulgarian copy** → `assets/js/i18n.js`, `assets/js/data/i18n-pages.js`, `assets/js/data/i18n-products.js`
- **Colours, fonts, spacing** → `assets/css/tokens.css`
- **Shared header / footer / cart drawer** → `assets/js/ui.js`

All prices are EUR and formatted with `Intl.NumberFormat` (`en-IE`). Free
shipping over €60, flat €4.90, plus free studio pickup.

## Languages (EN / BG)

The storefront is bilingual. English is the source of truth in the markup; a
Bulgarian layer sits on top and can be switched at any time from the **header**
or the **footer**. The choice is saved in `localStorage` (`NexusForge Studio:lang`) and
restored on the next page, and `<html lang>` plus the page title/description are
updated on every switch. Prices stay in EUR — only the copy changes.

How it works:

- Static pages are tagged with `data-i18n`, `data-i18n-html`,
  `data-i18n-placeholder`, `data-i18n-aria`, `data-i18n-title` or
  `data-i18n-alt` attributes. English text lives in the HTML; the first apply
  caches it, so switching back is lossless.
- JS-rendered UI (cards, PDP, drawer, search, cart summary) pulls strings through
  `LL.i18n.t(key, vars)` and re-renders on the `ll:lang` event.
- Strings live in `assets/js/i18n.js` (shared chrome, statuses, cart/order text),
  `assets/js/data/i18n-pages.js` (page copy) and
  `assets/js/data/i18n-products.js` (product titles, descriptions, specs, care,
  reviews and option labels).
- Placeholders like `{freeShipping}`, `{leadTime}`, `{brand}` are filled from
  `config.js` at render time.

To add copy: put the English text in the HTML with a `data-i18n` key, then add
the same key to the `bg` table in `i18n.js` (or the page/product data file). Copy
that only exists in `bg` is fine — English is read back from the DOM.

## Product artwork

The images in `assets/img/` are hand-built SVG illustrations. They are stand-ins
for photography: drop real photos into the same folder and point each product's
`images` array (in `products.js`) or the relevant `<img src>` at the new files.

## Deploy to GitHub Pages

1. Push this folder to a repository.
2. **Settings → Pages → Build and deployment**: source *Deploy from a branch*,
   branch `main`, folder `/ (root)`.
3. The site is live at `https://<user>.github.io/<repo>/`.

Every link is relative (`assets/…`, `product.html?p=…`), so it works from a
project subpath with no changes. `.nojekyll` stops GitHub from stripping files
whose names start with an underscore.

### Custom domain

Add a `CNAME` file containing your domain, point a DNS `CNAME` record at
`<user>.github.io`, and enable *Enforce HTTPS*. Update the absolute URLs in
`sitemap.xml` and `robots.txt` to the new domain.

## Local preview

Because the site uses no modules or fetch calls, opening `index.html` directly
(`file://`) works. For a closer match to production, serve the folder:

```bash
# any static server works
npx serve .
# or
python -m http.server
```

## Notes

- No build tools, no dependencies, no framework. Classic scripts in load order:
  `config → utils → data/products → i18n → data/i18n-pages → data/i18n-products → cart → components → ui → page`.
- Respects `prefers-reduced-motion` and keeps keyboard focus visible.
- Content is illustrative (NexusForge Studio is a placeholder brand). Replace the
  placeholder email, phone and WhatsApp number in `config.js` before launch.
