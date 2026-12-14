# Hungry

Hungry searches Yelp for restaurants and sorts results by best match, rating, or review count.

## Development

Use Node.js 20.19+ on the 20.x line or Node.js 22.12+ and Yarn Classic.

```sh
yarn install --frozen-lockfile
yarn start
```

Open [http://localhost:3000](http://localhost:3000). Set `REACT_APP_API_KEY` in `.env.local` for the existing Yelp integration. The browser bundle includes this value and the search sends it through the app’s existing CORS proxy. Keep production credentials on a server you control.

Run `yarn build` to generate the static site in `build/`. Run `yarn test` to invoke Node’s test runner.
