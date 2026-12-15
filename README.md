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
