# MCU Atlas

A 3D knowledge graph of the Marvel Cinematic Universe: titles, characters, variants, events, teams, species, artifacts, places and realities, with a timeline in release or in-universe order.

## Layout

- `site/index.html` — the app (uses 3d-force-graph from unpkg)
- `site/data.json` — generated dataset the app loads
- `data/*.js` — editable source data (titles, characters, enrich overrides, species/orgs/universes/events/items/relations/places)
- `build.js` — validates every cross-reference and writes `site/data.json`

## Editing data

Change files in `data/`, then run:

```
node build.js
```

Netlify runs the same command on deploy (see `netlify.toml`) and publishes the `site/` folder.
