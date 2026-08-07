# MenteX

**Author:** Muhammad Ayan

![MenteX logo](https://raw.githubusercontent.com/muhammadayantoorie-creator/MenteX/main/public/mentex_logo.jpg)

MenteX is an enterprise university examination management platform for scheduling exams, allocating seats, assigning invigilation duties, managing student and faculty records, publishing admit cards, and supporting examination-day verification.

## What It Covers

- Role-based Admin, Teacher, and Student portals
- Examination scheduling with table and calendar views
- Smart seat allocation and visual seat-map editing
- Invigilator duty allocation and conflict detection
- Student, teacher, room, and exam registers
- QR admit-card generation and gate verification
- Reports, bulk import/export, audit activity, and system health views
- Student self-service timetable, admit card, announcements, and appeals
- Firebase sign-in with Express JWT API authentication

## Project Visuals

The repository includes the exact project branding and campus artwork used by the application:

| MenteX branding | NUTECH campus |
| --- | --- |
| ![MenteX logo](https://raw.githubusercontent.com/muhammadayantoorie-creator/MenteX/main/public/mentex_logo.jpg) | ![NUTECH campus](https://raw.githubusercontent.com/muhammadayantoorie-creator/MenteX/main/public/campus_aerial_view.jpg) |

The application UI is rendered from the React components in `src/components` and uses the same assets shown above. An exact captured view of the current MenteX loading screen is included here:

![MenteX loading screen](https://raw.githubusercontent.com/muhammadayantoorie-creator/MenteX/main/docs/screenshots/mentex-landing.png)

The original full-resolution capture is available at [docs/screenshots/mentex-auth.png](https://raw.githubusercontent.com/muhammadayantoorie-creator/MenteX/main/docs/screenshots/mentex-auth.png). Additional authenticated workspace captures can be added to the same folder after signing in with a configured Firebase project.

## Architecture

```text
React + Vite frontend
        |
        +-- Firebase authentication
        +-- Express API (/api/v1)
                +-- JWT authentication
                +-- Zod request validation
                +-- Atomic JSON persistence (data/mentex-db.json)

Optional Django/DRF allocator service: backend/
```

The active runtime is the Express server in `server.ts`. The Django service remains available as a separate allocator backend. The runtime JSON store is intentionally ignored by Git and is created automatically on first server start.

## Requirements

- Node.js 20 or newer
- npm
- Firebase project credentials for Google authentication
- A strong `JWT_SECRET` outside development

## Run Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`. If that port is occupied, choose another port:

```bash
# PowerShell
$env:PORT = "3100"
npm run dev
```

## Environment

Configure the values in `.env` as needed:

```env
PORT=3000
NODE_ENV=development
JWT_SECRET=replace-with-a-long-random-secret
ALLOWED_ORIGINS=http://localhost:3000
GEMINI_API_KEY=your-gemini-key
```

Firebase client configuration is read by `src/lib/firebase.ts`. Never commit real credentials or production secrets.

## Validation and Production Build

```bash
npm run lint
npm run build
npm start
```

The build produces the Vite frontend and the bundled Express server in `dist/`. Feature-heavy portals and enterprise modals are loaded on demand to keep the initial page responsive.

## API Surface

The Express API is mounted under `/api/v1`:

- `/auth` - login, registration, and current profile
- `/students` - student records
- `/teachers` - faculty records
- `/rooms` - examination rooms
- `/exams` - examination schedules and status
- `/allocation` - seat allocation and seat maps
- `/duties` - invigilation assignments
- `/reports` - report generation
- `/student-portal` - student schedule, admit card, announcements, and appeals
- `/qr` - QR verification
- `/activities` - audit activity
- `/settings` - system settings
- `/health` - service health

Protected endpoints require an `Authorization: Bearer <token>` header. Request bodies are validated before controllers execute.

## Data and Security Notes

- Runtime records persist atomically to `data/mentex-db.json`.
- `data/` is excluded from version control.
- Production startup fails when `JWT_SECRET` is not explicitly configured.
- Set `ALLOWED_ORIGINS` to the exact frontend origins used in deployment.
- Replace development Firebase and API credentials before deployment.

## Repository Layout

```text
src/components/       React application screens and workflows
src/backend/          Express routes, controllers, services, validation, and persistence
src/services/         Frontend API clients
backend/              Optional Django allocator service
public/               MenteX logo, campus artwork, PWA assets, and uploads
```

## License

This repository is maintained for the MenteX university examination platform. Add the organization's approved license before public redistribution.
