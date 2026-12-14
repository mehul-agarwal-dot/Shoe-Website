# HASTE — 3D Sneaker Storefront

A concept website for a sneaker brand: a real-time 3D shoe, a browsable shoe rack, scroll-driven animation, and a working bag and checkout flow. Plain HTML, CSS and JavaScript. No build step.

## Features

- **3D shoe** built in code with [three.js](https://threejs.org/) (r128). It reacts to the mouse and to scrolling.
- **Scroll-assembling shoe:** outsole, midsole, knit, details and laces fly in and snap together as you scroll.
- **Examine view:** drag to spin the shoe and tap hotspots for details.
- **Shoe rack:** pick a pair, see its specs, switch colourways and pull it apart into layers.
- **Shop ("Get yours"):** model, colour and size picker, size finder, bag drawer, promo code, free-shipping bar, validated checkout and order confirmation.
- **Marketing:** limited-drop countdown with stock counter, sticky buy bar, exit-intent email offer, reviews and photo wall.
- **Scroll effects:** progress bar, letter-by-letter headings, velocity-driven marquee, pinned story, counters.
- Respects `prefers-reduced-motion`. Keyboard accessible (focus trap in the bag, Esc closes dialogs).

## Project structure

```
index.html        page markup
css/styles.css    all styles
js/config.js      EDIT THIS: brand, colours, shoes, shop rules, sample reviews
js/scene.js       loader, hero, 3D shoe, rack, scroll effects
js/shop.js        configurator, bag, checkout, drop, sticky bar, offers, reviews
.github/workflows/pages.yml   auto-deploy to GitHub Pages
```

Script order matters: three.js, then `config.js`, `scene.js`, `shop.js`.

## Run locally

ES modules are not used, so you can open `index.html` directly, but a local server is better:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Rebrand it

Open `js/config.js` and change:

| Setting | What it controls |
| --- | --- |
| `BRAND` | Name (shown as the giant hero text) and the five theme colours |
| `SH` | Each shoe: name, price, tagline, specs, colourways (`[name, shoeHex, accentHex]`) |
| `SHOP` | Currency, shipping, promo codes, sizes, stock, limited drop, payment link |
| `REV`, `PH` | Sample reviews and photo wall |

## Payments and security (read before going live)

The checkout is a **demo**: it validates the form and shows a confirmation, but no payment is taken.

- The site **never collects card numbers**. Do not add a card form to this page.
- For real payments, create a hosted checkout (Stripe Payment Link, Shopify, Razorpay) and put its URL in `SHOP.pay.url` in `js/config.js`. Note a Stripe Payment Link takes a fixed price, so a multi-item bag needs Stripe Checkout driven by a small server.
- Prices, stock, promo codes and the drop timer are client-side here, so anyone can change them in the browser. A real store must re-check all of them on a server.
- Emailed receipts, order records and the exit-offer email list also need a server.
- Reviews, photos and the drop stock/date in `config.js` are **sample data**. Use real, verified ones. Fake scarcity or fake reviews are illegal in many places.

## Analytics

Events (`add_to_bag`, `begin_checkout`, `purchase`, `lead`) are pushed to `window.dataLayer`. Add Google Tag Manager or GA4 to read them.

## Deploy to GitHub Pages

1. Push this repo to GitHub (default branch `main`).
2. In the repo, go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site.

## Browser support

Modern browsers with WebGL (Chrome, Edge, Firefox, Safari). Uses CSS `color-mix()` and the `translate` property.

## Roadmap

- Load real `.glb` shoe models (three.js `GLTFLoader`)
- Server-backed checkout and inventory
- "Build your own pair" configurator and AR try-on

## License

MIT. See [LICENSE](LICENSE).
