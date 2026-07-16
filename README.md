# AI Business OS — Sprint 1

Repository מקצועי ראשון.

## מבנה
- `apps/web` — React + TypeScript
- `services/api` — FastAPI
- `packages/ui` — Design System
- `docker-compose.yml` — PostgreSQL + Redis + API
- `preview/index.html` — תצוגה שנפתחת מיד ללא התקנות

## הרצת Frontend
```bash
npm install
npm run dev:web
```

## הרצת API
```bash
pip install -r services/api/requirements.txt
npm run dev:api
```

## Docker
```bash
docker compose up --build
```

## פתיחה מיידית
פתח את:
`preview/index.html`

## GitHub
ה־Repository כבר מאותחל כ־Git ומוכן להעלאה:
```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
