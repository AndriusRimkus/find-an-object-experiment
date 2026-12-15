# Find it: Market

A mobile-only hidden object game. One scene: a painted market stall with 10 hidden items. Pinch to zoom, drag to pan, tap an item to find it. The basket button (bottom left) shows what is left to find.

## How the scene was made

- **Scene:** a photo, turned into a storybook painting with the items painted in, then a second edit with the items removed (the background).
- **Cut-outs:** SAM 3 finds each item from a short phrase ("glasses", "brass bell") and returns its mask. Each item PNG is the painted scene inside that mask, grown a few pixels so its shadow goes with it.
- **Colors:** a channel mix (less red, more green and blue), applied to both images at once so the items still match.

## Run it

```
npm install
npm run dev
```

Open it on a phone (the dev server listens on your network), or use your browser's mobile view.

`npm run check` runs types, lint, format check and tests.

## Testing speed on a phone

The dev server runs React in dev mode, which is much slower. To judge how smooth pan and zoom feel, test the production build:

```
npm run build
npm run preview
```

The preview server also listens on your network, so open the printed network URL on the phone.

Things that keep panning smooth:

- **The picture moves as one GPU layer.** The zoomed content has `will-change: transform`, so the phone moves it as a ready-made layer instead of repainting the background, 10 item images and the click map on every frame.
- **No `backdrop-blur` over the picture.** A blurred see-through panel has to re-blur what is behind it on every frame of a drag. The top buttons use plain transparency instead.
- **Only the timer ticks.** The clock is its own small component, so the scene does not re-render every second.
