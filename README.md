# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Community map (Leaflet + OpenStreetMap)

The footer includes an interactive map powered by Leaflet and OpenStreetMap. No Mapbox account or API token is needed. Clicking the map places a marker and displays the selected latitude and longitude. The map opens centered on Ho Chi Minh City.

Install dependencies and start the app:

```bash
npm install
npm run dev
```

Please keep the OpenStreetMap attribution visible. The public OpenStreetMap tile service is intended for modest use and is subject to its [tile usage policy](https://operations.osmfoundation.org/policies/tiles/). For a high-traffic production app, use a tile provider or host tiles that meets your usage needs.

## Location search and post locations

- The community map supports searching for a place or address. Search results move the Leaflet map and place a marker.
- The post composer also supports searching for and attaching one location to a post.
- Attached post locations link to OpenStreetMap and show the selected coordinates.
- Location lookup uses the public Nominatim search endpoint. Requests are only sent after a user submits a search (not on every keystroke). For higher-volume or production use, use a hosted geocoding provider or your own Nominatim instance and follow the provider's usage policy.
- Map tiles are provided by OpenStreetMap contributors; keep the visible attribution on the map.
