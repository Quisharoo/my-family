# my family

A map of Quish households in the 1901, 1911 and 1926 Irish censuses that separates linked family lines from single sightings.

## use

The live site is at [quish-census.vercel.app](https://quish-census.vercel.app). To run it yourself you need Node.js 20.9 or later.

```sh
npm ci
npm run dev      # rebuilds the data, then serves on the local URL Next prints
npm run build    # production build
npm run start
```

On Vercel, import the repo with the Next.js preset. No environment variables are needed.

On the map, a lighter marker is a household found in one census only. A family line marks households linked across census years.

## how it works

The census records in the repo are the only input. `npm run data:build` turns them into everything the site shows:

1. [build-story-substrate.mjs](scripts/build-story-substrate.mjs) normalises the 1901, 1911 and 1926 records into households and links a household to one in the next census when they share a townland and a member with the same name has aged plausibly (about 10 years to 1911, 15 to 1926). The rules live in [quish-story-substrate.mjs](scripts/lib/quish-story-substrate.mjs).
2. [build-map-data.mjs](scripts/build-map-data.mjs) joins those lines with hand-curated townland coordinates and fails the build, listing each place, if any location is missing.

The outputs carry no build timestamp, so rebuilding unchanged records leaves the committed files unchanged. The map and its [share image](src/app/opengraph-image.js) read the same generated file, `src/data/quish-map-data.json`, so they can't disagree.

The links are deliberately conservative:

- Household trees show only relationships written on the census form.
- Cross-year links are evidence of continuity, not proof of wider kinship.
- Cousin, aunt or other cross-household claims need outside records.

## develop

```sh
npm test
```

The tests run on the files in this checkout without starting Next.js.

## license

MIT, see [LICENSE](LICENSE).
