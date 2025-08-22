import React from 'react';
import { useNotesContext } from '../context/NotesContext';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso || '';
  }
}

/**
 * NoteDetail shows the content of a selected note and provides actions.
 */
export function NoteDetail({ noteId, onEdit, onDeleted }) {
  const { getNote, deleteNote } = useNotesContext();

  if (!noteId) {
    return (
      <div className="detail">
        <h3 className="detail__title">No note selected</h3>
        <p className="detail__meta">Select a note from the list or create a new note.</p>
      </div>
    );
    }

  const note = getNote(noteId);

  if (!note) {
    return (
      <div className="detail">
        <h3 className="detail__title">Not found</h3>
        <p className="detail__meta">The selected note could not be found.</p>
      </div>
    );
  }

  return (
    <div className="detail">
      <div className="toolbar">
        <button className="btn" onClick={onEdit} aria-label="Edit note">✏️ Edit</button>
        <button
          className="btn danger"
          onClick={async () => {
            const yes = window.confirm('Delete this note? This action cannot be undone.');
            if (!yes) return;
            await deleteNote(note.id);
            onDeleted && onDeleted();
          }}
          aria-label="Delete note"
        >
          🗑️ Delete
        </button>
      </div>
      <h3 className="detail__title">{note.title || '(Untitled)'}</h3>
      <div className="detail__meta">
        Created {formatDate(note.createdAt)} • Updated {formatDate(note.updatedAt || note.createdAt)}
      </div>
      <div className="detail__content">{note.content || '(No content)'}</div>
    </div>
  );
}
