# Notes Manager

A full-stack notes management application with JWT authentication and a glassmorphism UI.

## Tech Stack

- **Frontend:** Vue 3, TypeScript, Tailwind CSS, Vue Router, Axios
- **Backend:** ASP.NET Core 10, Entity Framework Core, SQLite, JWT Bearer Auth
- **Design:** Glassmorphism with animated gradients and blur effects

## Features

- User registration and login (JWT)
- Create, read, update, delete notes
- Each user sees only their own notes
- Responsive grid layout (1/2/3 columns)
- Dark glassmorphism UI with animated backgrounds
- Loading states and error handling

## How to Run

### Backend API
```bash
cd notes-manager-api-week-1
dotnet run
```
API runs on `http://localhost:5195`

### Frontend
```bash
cd items-frontend-vue
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Create account |
| POST | /api/auth/login | No | Login, returns JWT |
| GET | /api/notes | Yes | Get user's notes |
| POST | /api/notes | Yes | Create note |
| PUT | /api/notes/{id} | Yes | Update note |
| DELETE | /api/notes/{id} | Yes | Delete note |

## Project Structure

```
├── items-frontend-vue/       # Vue 3 frontend
│   ├── src/
│   │   ├── views/            # Login, Register, Notes pages
│   │   ├── components/       # AppHeader, NoteCard, NoteForm
│   │   ├── services/         # API service layer
│   │   ├── stores/           # Auth state management
│   │   └── router/           # Vue Router config
│   └── ...
└── notes-manager-api-week-1/ # .NET API
    ├── Controllers/          # Auth + Notes controllers
    ├── Models/               # User, Note entities
    ├── DTOs/                 # Request/Response DTOs
    ├── Data/                 # EF Core DbContext
    └── Migrations/           # Database migrations
```
