<h1 align="center">StudyFlow</h1>

<p align="center">Spaced-repetition practice for Open University exams.</p>

<p align="center">
  <a href="https://studyflow.yontank.dev"><strong>Live app</strong></a> ·
  <a href="https://github.com/yontank/StudyflowBackend">Backend</a>
</p>

StudyFlow turns past Open University exams into a daily review queue. Pick a course, work through the questions due today, rate how well you knew each one, and StudyFlow decides when you see it again.

This repository is the web frontend. The API lives in [StudyflowBackend](https://github.com/yontank/StudyflowBackend).

## What do you get?

- [x] Login to the app each day and select your course
- [x] Practice exam questions, or filter them by year or topic.
- [x] show detailed charts about what questions were asked the most, your progress, and more.
- [ ] get a detailed review every week on your strong/weak subjects

## Screenshots

<p align="center">
  <img src="./.github/readme/demo.gif" width="100%" alt="A walkthrough of the StudyFlow app" />
</p>

## Tech stack

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./.github/readme/architecture-dark.png">
  <img src="./.github/readme/architecture.png" alt="StudyFlow frontend architecture">
</picture>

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

### Scripts

| Command                     | What it does                        |
| --------------------------- | ----------------------------------- |
| `npm run dev`               | Starts the dev server               |
| `npm run build`             | Type-checks and builds to `dist/`   |
| `npm run preview`           | Serves the production build locally |
| `npm run lint`              | Runs ESLint                         |
| `npm run format`            | Formats everything with Prettier    |
| `sh scripts/get-openapi.sh` | Regenerates `src/api.d.ts`.         |
