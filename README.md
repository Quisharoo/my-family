# Quish Family Explorer

The map shows Quish households recorded in the 1901, 1911 and 1926 Irish censuses. A lighter marker means we found a household in one census. A linked line means we have evidence of continuity across years.

## Check the evidence

Run `npm test` from the repository root with Node.js. The tests use the files in this checkout and run without starting Next.js. For the distinction between linked lines and isolated sightings, run just the map tests.

```sh
node --test test/build-map-payload.test.mjs test/family-line-utils.test.mjs
```

`npm run data:build` rebuilds the analysis and both views from the census data. The [map builder](scripts/build-map-data.mjs) combines the analysis with townland coordinates and reports any missing locations. The [map](src/app/page.js) and its [share image](src/app/opengraph-image.js) read the same generated file, `src/data/quish-map-data.json`.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL shown by Next.

## Build for deploy

```bash
npm run build
npm run start
```

## Deploy on Vercel

- Import the `my-family` folder as a Vercel project.
- Framework preset: `Next.js`
- No environment variables are required for the current static dataset.

## Census interpretation rules

- Household trees show only relationships written on the census form.
- Cross-year links are continuity evidence, not proof of wider kinship.
- Cross-household cousin, aunt, or first-cousin claims still need outside records.
