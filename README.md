# Nuxt Starter Template

[![Nuxt UI](https://img.shields.io/badge/Made%20with-Nuxt%20UI-00DC82?logo=nuxt&labelColor=020420)](https://ui.nuxt.com)

Use this template to get started with [Nuxt UI](https://ui.nuxt.com) quickly.

- [Live demo](https://starter-template.nuxt.dev/)
- [Documentation](https://ui.nuxt.com/docs/getting-started/installation/nuxt)

<a href="https://starter-template.nuxt.dev/" target="_blank">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://ui.nuxt.com/assets/templates/nuxt/starter-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="https://ui.nuxt.com/assets/templates/nuxt/starter-light.png">
    <img alt="Nuxt Starter Template" src="https://ui.nuxt.com/assets/templates/nuxt/starter-light.png" width="830" height="466">
  </picture>
</a>

> The starter template for Vue is on https://github.com/nuxt-ui-templates/starter-vue.

## Quick Start

```bash [Terminal]
npm create nuxt@latest -- -t ui
```

## Deploy your own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-name=starter&repository-url=https%3A%2F%2Fgithub.com%2Fnuxt-ui-templates%2Fstarter&demo-image=https%3A%2F%2Fui.nuxt.com%2Fassets%2Ftemplates%2Fnuxt%2Fstarter-dark.png&demo-url=https%3A%2F%2Fstarter-template.nuxt.dev%2F&demo-title=Nuxt%20Starter%20Template&demo-description=A%20minimal%20template%20to%20get%20started%20with%20Nuxt%20UI.)

## Setup

Make sure to install the dependencies:

```bash
pnpm install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
pnpm dev
```

## Production

Build the application for production:

```bash
pnpm build
```

Locally preview production build:

```bash
pnpm preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Firebase authentication

Firebase's public web-app configuration is prefilled in `nuxt.config.ts` and `.env.example`; environment variables can override it for another project. Enable Email link (passwordless) and Google under Firebase Authentication → Sign-in method, and add your app host to the authorized domains. Firebase Analytics initializes in browsers where it is supported.

After Firebase auth succeeds, the client sends `POST /api/auth/session` with `{ idToken, username }`. Implement this endpoint on the server to verify the token with Firebase Admin and create the app session/user record. The endpoint is intentionally not implemented yet; while it is unavailable, Firebase client authentication still succeeds and the app shows a warning.

### Firebase Admin and App Hosting

The server-side helper at `server/utils/firebaseAdmin.ts` lazily initializes Firebase Admin with Application Default Credentials and exposes `getFirebaseAdminAuth()` for server routes. For local development, the ignored `.env` points `GOOGLE_APPLICATION_CREDENTIALS` at the service-account JSON outside the repository. Never copy or commit that JSON file.

On Firebase App Hosting, do not set `GOOGLE_APPLICATION_CREDENTIALS` and do not upload the service-account key. App Hosting supplies Application Default Credentials to the runtime service account. Ensure the backend runtime service account has the Firebase Authentication permissions needed by the server code (for example, Firebase Authentication Admin when performing user-management operations). Set `NUXT_FIREBASE_ADMIN_PROJECT_ID=pushback-fb760` in the App Hosting environment if the project ID needs to be explicit.

The auth session endpoint remains a placeholder for server implementation. In that endpoint, call `getFirebaseAdminAuth().verifyIdToken(idToken)` before trusting client token claims.

## Renovate integration

Install [Renovate GitHub app](https://github.com/apps/renovate/installations/select_target) on your repository and you are good to go.
