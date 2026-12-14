# PHARVEX

PHARVEX is a healthcare access application built with React and Vite.

## Development

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

## Quality Checks

Run ESLint and create a production build:

```sh
npm run lint
npm run build
```

## Demo Authentication

The facility and appointment pages require a demo account. Create an account or sign in using the links on the authentication screens. Demo account records are stored in this browser, and the active session lasts until the browser tab is closed.

This front-end-only flow is for development demos, not production access control. Browser storage and route guards can be modified or bypassed; protect real user data with server-side authentication and authorization before production.