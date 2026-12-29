# PlaywrightAPI

## Setup

Install dependencies and copy `.env.example` to `.env`. Set `API_TOKEN` to a
GitHub personal access token with permission to create issues in the target
repository. `API_BASE_URL` defaults to `https://api.github.com`.

```sh
npm ci
npx playwright install
npx playwright test
```