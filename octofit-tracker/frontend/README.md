# Octofit Tracker Frontend

## Required Environment Variable

The frontend expects Vite environment variable `VITE_CODESPACE_NAME` to be defined.

Create `.env.local` in `octofit-tracker/frontend`:

```bash
VITE_CODESPACE_NAME=your-codespace-name
```

When this variable is set, the app calls API endpoints in this format:

```text
https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/[component]/
```

Examples:

- `https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/users/`
- `https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities/`
- `https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams/`
- `https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/leaderboard/`
- `https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts/`

## Safe Fallback

If `VITE_CODESPACE_NAME` is not set, the app uses a safe fallback API base URL:

```text
http://localhost:8000/api
```

This prevents invalid URLs like `https://undefined-8000.app.github.dev/...`.

## Run

```bash
npm install --prefix octofit-tracker/frontend
npm run dev --prefix octofit-tracker/frontend
```
