# Master React Native

Three-part system:
- backend-api (Node/Express/MySQL)
- admin-panel (React/Vite)
- mobile-app (React Native/Expo)

## Quick start

### Backend API

```bash
cd backend-api
npm install
cp .env.example .env
npm start
```

### Admin panel

```bash
cd admin-panel
npm install
cp .env.example .env
npm run dev
```

### Mobile app

```bash
cd mobile-app
npm install
cp .env.example .env
npm run start
```

## Environment variables

See:
- backend-api/.env.example
- admin-panel/.env.example
- mobile-app/.env.example

## Notes for App Store prep
- Update the bundle identifier in mobile-app/app.json.
- Add app icon and splash assets and reference them in app.json.

## QA checklist (acceptance criteria)
- API endpoints and response shapes: backend-api/src/routes and backend-api/src/controllers
- Admin CRUD for modules and lessons: admin-panel/src/App.jsx
- Mobile app screen flow and behavior: mobile-app/src/screens
- Bookmarks and completion persist locally: mobile-app/src/storage
- Theme toggle persists: mobile-app/src/theme/ThemeProvider.js
- All parts run locally with .env setup: .env.example files in each app
