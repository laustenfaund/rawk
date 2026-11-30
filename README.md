# rawk

A storefront for one-of-a-kind found rocks. Each rock stands up on its own and is sold as one of one, in three size groups: Beginner (smallest), Intermediate, Advanced (largest).

Built for Make and Do, Founding Federation, The Multiverse School.

## How the site is put together

| File or folder | What it is |
| --- | --- |
| `index.html` | The home page. Its colors, fonts and layout are set in the `<style>` block at the top. |
| `images/textures/` | The background photos, one per page. |

Pages still to come: Shop, Product, About, Care, FAQ / Shipping & Returns, Cart.

## Where things live in `index.html`

- **Colors and fonts:** the `:root` block at the top of the `<style>` section. Change a value there and it changes everywhere.
- **Which photo goes behind which page:** the "page background" block in the `<style>` section. Each page's `<body>` has a class (for example `page-home`) that picks its photo. The photo stays still while the page scrolls over it.
- **Featured rocks:** the `items` list near the bottom, in the `<script>` section. Each rock is one line: number, name, size group, price.
- **Hover effects:** the "retype effect" part of the `<script>` section.

## What it stands on

- **Hosting:** GitHub Pages (free, static files only).
- **Fonts:** Google Fonts (Xanh Mono, Syne Mono).
- **No database, no accounts, no payments.** The site stores nothing about visitors. The cart and newsletter are layout only.
- **Who keeps it running:** the owner of this repository.
