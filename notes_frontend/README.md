# Notes Frontend (React)

A modern, minimalistic notes application with a responsive sidebar layout. Supports creating, editing, deleting, listing, viewing details, and searching notes.

## Tech
- React 18 (Create React App)
- No UI framework; custom CSS with the requested theme colors:
  - Primary: `#1976d2`
  - Secondary: `#424242`
  - Accent: `#ff9800`

## Features
- Create notes
- Edit notes
- Delete notes
- List all notes
- View note details
- Search notes (title and content)

## Data persistence
- By default, the app uses browser localStorage.
- Optionally, you can configure a backend API:
  - Set `REACT_APP_NOTES_API` to your backend base URL (e.g., `http://localhost:4000`).
  - Expected endpoints (REST):
    - GET `/notes` -> list notes
    - POST `/notes` -> create note ({ title, content })
    - GET `/notes/:id` -> get note
    - PUT `/notes/:id` -> update note
    - DELETE `/notes/:id` -> delete note

See `.env.example` for configuration.

## Scripts

- `npm start` — start dev server using localStorage mode.
- `npm run start:api` — start dev server with `REACT_APP_NOTES_API=http://localhost:4000`.
- `npm test` — run tests (non-interactive).
- `npm run build` — build for production.

## Project structure

```
src/
  notes/
    components/
      NoteDetail.jsx
      NoteForm.jsx
      NotesList.jsx
    context/
      NotesContext.jsx
    hooks/
      useNotesSearch.js
    services/
      notesService.js
    NotesApp.jsx
    NotesApp.js
  App.js
  App.css
  index.js
```

## Design and Layout

- Sidebar on the left with brand and actions.
- Main panel with header (search) and two-column layout:
  - Left: notes list (filterable)
  - Right: note detail or editor
- Responsive:
  - Stacks into single column on smaller screens.

## Environment variables

- `REACT_APP_NOTES_API` — optional; when provided, the app will call the backend instead of localStorage.

