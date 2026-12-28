# NBA Scoreboard

NBA scores, box scores, standings and team pages, built with Next.js and
Tailwind CSS.

## Running it

Needs Node 20.9 or newer.

```
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.

Other commands:

- `yarn build` then `yarn start` runs the production version
- `yarn lint` checks the code

## Pages

- `/` shows a day's games, with live scores
- `/boxscore?bid=<game id>` shows one game's scoring, leaders and player stats
- `/standings` shows the standings by conference or league
- `/team?id=<team id>` shows a team's leaders, injuries, league rankings,
  results and schedule

## How it works

Data comes from ESPN's public API. It's unofficial, so it can change without
notice. The browser never calls it directly: the routes in `pages/api` fetch it,
keep only what the pages need, and cache the result briefly.

- `utils/espnApi.js` has the ESPN URLs and makes the requests
- `utils/cache.js` holds results in memory
- `utils/refresh.js` decides when a page should refresh its data

## Future work

- Automated tests
- Individual player pages
- Team rosters and past seasons
