import React, { useMemo, useState } from 'react';
import { NotesProvider } from './context/NotesContext';
import { Sidebar } from './components/Sidebar';
import { NotesList } from './components/NotesList';
import { NoteDetail } from './components/NoteDetail';
import { NoteForm } from './components/NoteForm';
import { useNotesSearch } from './hooks/useNotesSearch';

/**
 * NotesApp is the main shell: sidebar + main content with search,
 * list, details, and create/edit panel.
 */
export function NotesApp() {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(null);
  const [mode, setMode] = useState('view'); // view | create | edit

  const onCreateNew = () => {
    setMode('create');
    setSelectedId(null);
  };

  const onSelectNote = (id) => {
    setSelectedId(id);
    setMode('view');
  };

  const onEditNote = (id) => {
    setSelectedId(id);
    setMode('edit');
  };

  const onCancelEdit = () => {
    if (selectedId) setMode('view');
    else setMode('view');
  };

  const searchState = useNotesSearch(query);

  return (
    <NotesProvider>
      <div className="app-shell">
        <Sidebar onCreateNew={onCreateNew} />
        <main className="main">
          <header className="header">
            <h1>Notes</h1>
            <div className="searchbar" role="search">
              <span aria-hidden="true">🔎</span>
              <input
                placeholder="Search notes by title or content..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search notes"
              />
            </div>
          </header>

          <section className="content">
            <section className="panel" aria-label="Notes list">
              <NotesList
                query={query}
                onSelect={onSelectNote}
                selectedId={selectedId}
                results={searchState}
              />
            </section>

            <section className="panel" aria-label="Note details or editor">
              {mode === 'create' && (
                <NoteForm
                  onCancel={onCancelEdit}
                  onDone={(id) => {
                    setSelectedId(id);
                    setMode('view');
                  }}
                />
              )}
              {mode === 'edit' && selectedId && (
                <NoteForm
                  noteId={selectedId}
                  onCancel={onCancelEdit}
                  onDone={(id) => {
                    setSelectedId(id);
                    setMode('view');
                  }}
                />
              )}
              {mode === 'view' && (
                <NoteDetail
                  noteId={selectedId}
                  onEdit={() => selectedId && onEditNote(selectedId)}
                  onDeleted={() => {
                    setSelectedId(null);
                    setMode('view');
                  }}
                />
              )}
            </section>
          </section>
        </main>
      </div>
    </NotesProvider>
  );
}
