# Coffee House

A responsive coffee shop landing page with an API-powered product search.

## Requirements

- Node.js 20.19+ or 22.12+

## Run locally

1. Install dependencies:

   `npm install`

2. Start the Vite development server:

   `npm run dev`

Open the local URL printed by Vite. The menu starts with a search for coffee; enter a product name to search. Requests are sent after a short pause in typing.

## Type check and production build

- Check TypeScript in strict mode: `npm run typecheck`
- Create a production build: `npm run build`
- Preview the production build: `npm run preview`

The app uses the public [Open Food Facts Search API](https://openfoodfacts.github.io/search-a-licious/users/ref-openapi/) and does not need an API key. Network access is required. Product data is provided by Open Food Facts under the Open Database License.

Private environment files are excluded by `.gitignore`. No API key or other secret is required for the current API.
