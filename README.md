<h1 align="center">StudyFlow</h1>

<p align="center">Spaced-repetition practice for Open University exams.</p>

<p align="center">
  <a href="https://studyflow.yontank.dev"><strong>Live app</strong></a> ·
  <a href="https://github.com/yontank/StudyflowBackend">Backend</a>
</p>

StudyFlow turns past Open University exams into a daily review queue. Pick a course, work through the questions due today, rate how well you knew each one, and StudyFlow decides when you see it again.

This repository is the web frontend. The API lives in [StudyflowBackend](https://github.com/yontank/StudyflowBackend).

## What you get

- **A daily review queue.** Each course shows how many questions are due today. One click starts the session.
- **Real exam questions.** Questions come from past exams. Try each one yourself before you reveal the answer.
- **Rate and move on.** Mark each answer _Again_, _Hard_, _Okay_ or _Easy_. Your rating decides when the question comes back.
- **A whiteboard beside every question.** An [Excalidraw](https://excalidraw.com) canvas sits next to the question, for working things out.
- **Google sign-in.** One click, no new password.

## Screenshots

<p align="center">
  <img src="./.github/readme/demo.gif" width="100%" alt="A walkthrough of the StudyFlow app" />
</p>

## Tech stack

| Area           | Tools                                                                       |
| -------------- | --------------------------------------------------------------------------- |
| Framework      | React 19 with the React Compiler, TypeScript, Vite                          |
| Routing & data | TanStack Router (file-based), TanStack Query                                |
| API client     | `openapi-fetch` and `openapi-react-query`, typed from the backend's OpenAPI |
| UI             | Tailwind CSS v4, shadcn/ui (Radix), Excalidraw                              |
| Auth           | Google sign-in through `@react-oauth/google`                                |
| Tooling        | ESLint, Prettier, Husky with lint-staged, GitHub Actions                    |
| Hosting        | Cloudflare Workers (static assets)                                          |

### Typed API

The backend publishes an OpenAPI spec. [`scripts/get-openapi.sh`](scripts/get-openapi.sh) turns it into TypeScript types in `src/api.d.ts`. `openapi-react-query` uses those types, so the compiler checks every call against the backend's real paths, parameters and responses:

```ts
const { data: courses } = $api.useQuery('get', '/api/v1/courses/')
```

### Routing

Each route is a file under [`src/routes`](src/routes). Every page that needs sign-in lives under the pathless `_auth` layout. Its `beforeLoad` sends signed-out visitors to `/login?redirect=…`, and after sign-in they return to the page they asked for. The router gets the auth state through its context ([`src/App.tsx`](src/App.tsx)).

```
src/routes/
├── index.tsx                → redirects to /courses or /login
├── login.tsx                → Google sign-in
└── _auth/                   → everything below needs sign-in
    ├── route.tsx            → auth guard + navbar layout
    └── courses/
        ├── index.tsx        → /courses
        └── $courseId/
            ├── index.tsx    → /courses/:courseId
            └── practice.tsx → /courses/:courseId/practice
```

## Running locally

You need Node.js 22 or newer and a running [StudyFlow backend](https://github.com/yontank/StudyflowBackend).

```bash
git clone https://github.com/yontank/StudyFlowFrontend.git
cd StudyFlowFrontend
npm install
```

Create a `.env` file in the project root:

```bash
VITE_GOOGLE_OAUTH_CLIENT_ID=your-client-id.apps.googleusercontent.com
VITE_BACKEND_DOMAIN=http://localhost:8000
```

| Variable                      | What it is                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------- |
| `VITE_GOOGLE_OAUTH_CLIENT_ID` | A Google OAuth client ID. Add `http://localhost:5173` to its authorized JavaScript origins. |
| `VITE_BACKEND_DOMAIN`         | The backend's base URL.                                                                     |

Then start the dev server:

```bash
npm run dev
```

The app runs at http://localhost:5173. If that port is taken, the server stops instead of picking another one.

If you'd rather use a container, open the repo in VS Code and choose **Reopen in Container**. The dev container installs the dependencies and starts the dev server for you.

### Scripts

| Command                     | What it does                                                                                                      |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `npm run dev`               | Starts the dev server                                                                                             |
| `npm run build`             | Type-checks and builds to `dist/`                                                                                 |
| `npm run preview`           | Serves the production build locally                                                                               |
| `npm run lint`              | Runs ESLint                                                                                                       |
| `npm run format`            | Formats everything with Prettier                                                                                  |
| `sh scripts/get-openapi.sh` | Regenerates `src/api.d.ts`. It expects the backend at `host.docker.internal:8000`, which suits the dev container. |

### Deploying

The production build is a static site that Cloudflare Workers serves ([`wrangler.jsonc`](wrangler.jsonc)). Unknown paths fall back to `index.html`, so client-side routes still work on refresh. `VITE_*` variables are baked in at build time, so set them before you build.

```bash
npm run build
npx wrangler deploy
```

## License

[MIT](LICENSE)
