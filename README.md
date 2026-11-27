# Mistwood Café, sample café website

A sample one-page website for a café in Mahabaleshwar, used to show local cafés and
restaurants what their own site could look like. **Mistwood Café is a made-up café.**
All prices, timings and the address are sample content.

Static Next.js site (App Router, `output: 'export'`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build
```bash
npm run build      # outputs to ./out
```

## Content
Everything is in `site.config.js`: menu, timings, specials, gallery, contact.
To add your own WhatsApp to the "Like this design?" strip, fill in `maker`.

## Photos
Free photos from [Unsplash](https://unsplash.com), linked directly (free to use under the Unsplash licence).
For a real client, replace them with the owner's own photos.

## Deploy (GitHub Pages)
Push to `main`, then set Settings > Pages > Source to **GitHub Actions**.
