# FPL Assistant — Frontend

React SPA for the [FPL Assistant](https://github.com/kingba2395/fpl-assistant) backend. Connects to a serverless AWS API to deliver personalised Fantasy Premier League suggestions.

Live app: https://d3nfje2mdvj2a6.cloudfront.net/

## Key patterns demonstrated

### Auth flow (Cognito)
`src/auth/AuthContext.jsx` + `src/pages/Login.jsx` + `src/pages/Signup.jsx`

1. **Signup** — POST to `/auth/signup`, Cognito creates an unverified user and sends a verification email
2. **Email verification** — handled entirely by Cognito (no frontend code needed)
3. **Login** — POST to `/auth/login`, receives `idToken`, `accessToken`, `refreshToken` (Cognito JWTs)
4. **Token storage** — `idToken` stored in `localStorage`, rehydrated on page load so auth survives refreshes
5. **Protected routes** — `PrivateRoute` in `App.jsx` redirects unauthenticated users to `/login`

### API calls
`src/api/client.js`

A single `request()` helper reads the stored JWT and attaches it as a Bearer token on every call. All API methods are defined in one place — components just call `api.getSuggestions()` etc. without handling headers themselves.

### State management
`src/pages/Dashboard.jsx`

Uses `useReducer` to manage the async data-fetching lifecycle with explicit `FETCH_START / FETCH_SUCCESS / FETCH_ERROR` actions — cleaner than three separate `useState` calls for loading, error, and data. The `useEffect` dependency on `linkedTeamId` means suggestions automatically re-fetch whenever a team is linked.

The notification toggle shows an **optimistic UI update** pattern: state is updated immediately, and reverted if the API call fails.

## Project structure

```
src/
├── auth/
│   └── AuthContext.jsx   Global auth state via React Context + useAuth() hook
├── api/
│   └── client.js         Fetch wrapper — adds auth header to all requests
├── pages/
│   ├── Login.jsx          Login form
│   ├── Signup.jsx         Signup + post-registration verification screen
│   └── Dashboard.jsx      Main view — useReducer state, tab navigation, team linking
└── components/
    ├── CaptainPicks.jsx   Ranked captain suggestions with fixture badges
    ├── Transfers.jsx      Paired in/out transfer recommendations
    └── TopPlayers.jsx     Sortable player table
```

## Running locally

```bash
cp .env.example .env.local
# Set VITE_API_URL to your deployed API Gateway URL

npm install
npm run dev
```

## Tech

- React 18 with hooks (no Redux — Context API + useReducer is sufficient)
- React Router v6 for client-side routing
- Vite for bundling
- Plain CSS-in-JS (inline styles) — no CSS framework dependency
