# UI/UX Designer Portfolio

React + Vite implementation of a UI/UX designer portfolio landing page based on
the supplied reference image.

## Development

```sh
npm install
npm run dev
```

## Available scripts

- `npm run dev` starts the local Vite server.
- `npm run build` creates the production build.
- `npm run lint` runs Oxlint.
- `npm run preview` serves the production build locally.

## Image replacement workflow

The current design uses CSS-generated placeholder artwork with fixed card sizes
and aspect ratios. When final images are provided, add them under `public/` or
`src/assets/`, then replace the matching placeholder block in `src/App.jsx`
while preserving the surrounding container classes to avoid layout shifts.
