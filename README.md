# rawk

A storefront for one-of-a-kind found rocks. Each rock stands up on its own and is sold as one of one, in three size groups: Beginner (smallest), Intermediate, Advanced (largest).

Built for Make and Do, Founding Federation, The Multiverse School.

## How the site is put together

| File or folder | What it is |
| --- | --- |
| `index.html` | Home page |
| `shop.html` | Shop: every rock, with a size filter. Sold rocks stay listed, marked sold. |
| `product.html` | One page for every rock. `product.html?rock=0001` shows rock No. 0001 from the rock list. |
| `cart.html` | Cart: chosen rocks, remove, subtotal, shipping and total. |
| `checkout.html` | Checkout: contact and shipping form with checks, then an order confirmation. **No payment is taken** (no card fields; nothing is sent or saved). |
| `about.html` | About, with a Contact section (`about.html#contact`). |
| `care.html` | Care guide. |
| `faq.html` | FAQ, with Shipping & Returns (`faq.html#shipping`). |
| `css/site.css` | The look for every page: colors, fonts, panels, hover effects, layout. |
| `js/rocks.js` | **The rock list.** Every page that shows rocks reads from here. |
| `js/site.js` | Shared parts: the header and footer, how a rock card looks, the hover effects. |
| `images/textures/` | Background photos, one per page. |
| `images/rocks/` | Product photos (to come). |


## Common changes

- **Add or edit a rock:** open `js/rocks.js`. Instructions are at the top of the file. Copy an entry and change the details.
- **Put a rock on the home page:** set `featured: true` for it in `js/rocks.js`. The first four show.
- **Mark a rock sold:** set `sold: true`. It stays in the shop, marked sold, and can't be added to the cart.
- **Add photos to a rock:** put the files in `images/rocks/` and list their names in that rock's `photos`, main photo first. Up to four show on its page.
- **Set shipping costs:** `SHIPPING` at the bottom of `js/rocks.js`, one amount per size group. An order pays the highest one among its rocks.
- **Change colors or fonts:** the `:root` block at the top of `css/site.css`. Change a value there and it changes on every page.
- **Change a page's background photo:** the "page background" block in `css/site.css`. Each page's `<body>` has a class (for example `page-shop`) that picks its photo. The photo stays still while the page scrolls over it.
- **Change the menu or footer:** the `HEADER` and `FOOTER` sections at the top of `js/site.js`. One change updates every page.

## What it stands on

- **Hosting:** GitHub Pages (free, static files only).
- **Fonts:** Google Fonts (Xanh Mono, Syne Mono).
- **No database, no accounts, no payments.** The site stores nothing about visitors. The cart remembers chosen rocks in the visitor's own browser only; nothing is sent and no payment is taken. The newsletter is layout only.
- **Who keeps it running:** the owner of this repository.
