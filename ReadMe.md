# StudyTrack

StudyTrack is a web application for CU Boulder students. Users add their courses and assignments, see upcoming deadlines on one page and log study sessions against each assignment. The profile page shows study hours per course, and an AI feature breaks a large assignment into smaller tasks.

## Contributors

- Marcus Feist (MarcusF5429)
- Nate Koo (nate-koo)
- Lucas Lopes (lulo2258)
- Nathan Novankham (nano6166)
- Krishiv Singh (krsi9308)

## Technology Stack

- Node.js with Express (application server)
- HTML, Bootstrap 5 and JavaScript (pages)
- PostgreSQL with pg-promise (database)
- express-session and bcrypt (login)
- Google Gemini API (AI task breakdown)
- Canvas REST API (course import)
- Docker Compose (containers)
- Mocha and Chai (tests)
- Render (deployment)
- GitHub project board (task tracking)

## Prerequisites

- Docker Desktop
- Git

## Running the Application Locally

Run these commands from the `ProjectSourceCode/` folder.

1. Create your settings file, then open `.env` and replace the `change-me` values with your own:

   ```
   cp .env.example .env
   ```

2. Start the database and the server:

   ```
   docker compose up
   ```

3. Open http://localhost:3000 and register a new account.

4. Stop the app with `Ctrl+C`, then run `docker compose down`.

To rebuild the database from scratch after `create.sql` changes (this erases local data):

```
docker compose down --volumes
docker compose up
```

## Optional Features: AI Task Breakdown and Canvas Sync

Both features read their settings from `ProjectSourceCode/.env`. Restart with `docker compose down` and `docker compose up` after changing it.

**AI task breakdown (Google Gemini):**

1. Create a free API key at https://aistudio.google.com/apikey.
2. Add `GEMINI_API_KEY=<your key>` to `.env`.
3. Add an assignment with a due date, open "Break into smaller tasks", and click "Generate with AI".

The app uses `gemini-3.5-flash-lite`, with `gemini-flash-lite-latest` as a backup when the first model is busy. Set `GEMINI_MODEL` in `.env` to use another model. The prompts and replies used to build this feature are in `MilestoneSubmissions/genAI_usage_extra_credit.txt`.

**Canvas sync:**

- With a real Canvas access token: open Settings on the My courses page, save the token, then click "Sync with Canvas". The token is stored encrypted.
- CU Boulder does not let students create tokens, so for demos add `CANVAS_DEMO=true` to `.env`. Any token text then works, and Sync imports sample courses and assignments.

## Running the Tests

Run these commands from `ProjectSourceCode/`:

```
cp .env.test.example .env.test
docker compose -p lab10-tests -f docker-compose.test.yaml run --rm --no-deps tests npm install
docker compose -p lab10-tests -f docker-compose.test.yaml up --abort-on-container-exit --exit-code-from tests
docker compose -p lab10-tests -f docker-compose.test.yaml down
```

To check the repo for junk files and leftover merge conflicts:

```
npm run check:repo
```

## Deployed Application

https://track-v49i.onrender.com/login
