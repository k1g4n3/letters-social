# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Community map (Mapbox)

The footer includes an interactive Mapbox map. Clicking the map places a marker and displays the selected latitude and longitude. The map opens centered on Ho Chi Minh City.

Set `VITE_MAPBOX_ACCESS_TOKEN` to a Mapbox **public** (`pk.`) access token when running locally. For GitHub Pages, add the same value as a repository Actions secret named `VITE_MAPBOX_ACCESS_TOKEN`; the deployment workflow passes it to the Vite build. Use a public token restricted to your deployed domain because Vite includes it in the browser bundle.

Install dependencies and start the app:

```bash
npm install
npm run dev
```

## Location search and post locations

- The community map supports searching for a place or address. Search results move the Mapbox map and place a marker.
- The post composer also supports searching for and attaching one location to a post.
- Attached post locations link to OpenStreetMap and show the selected coordinates.
- Location lookup uses the public Nominatim search endpoint. Requests are only sent after a user submits a search (not on every keystroke). For higher-volume or production use, use a hosted geocoding provider or your own Nominatim instance and follow the provider's usage policy.
- Map tiles and the fixed community landmark lookup are provided by Mapbox.
