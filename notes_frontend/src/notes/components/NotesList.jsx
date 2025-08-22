import React, { useMemo } from 'react';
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
 * NotesList displays the list of notes and supports search via props.results
 */
export function NotesList({ query, onSelect, selectedId, results }) {
  const { notes, loading } = useNotesContext();

  const data = useMemo(() => {
    if (!results) return notes;
    return results.items;
  }, [results, notes]);

  if (loading) return <div className="empty">Loading notes…</div>;

  if (!data.length) {
    return (
      <div className="empty">
        {query ? 'No notes match your search.' : 'No notes yet. Create your first note!'}
      </div>
    );
  }

  return (
    <div className="note-list">
      {data.map((n) => (
        <button
          key={n.id}
          className="note-item"
          onClick={() => onSelect(n.id)}
          aria-pressed={selectedId === n.id}
          style={{
            borderColor: selectedId === n.id ? '#bcd7fa' : undefined,
            boxShadow: selectedId === n.id ? '0 0 0 3px rgba(25,118,210,.08)' : undefined,
            textAlign: 'left',
          }}
        >
          <h3 className="note-title">{n.title || '(Untitled)'}</h3>
          {n.content ? (
            <p className="note-snippet">{n.content.slice(0, 140)}{n.content.length > 140 ? '…' : ''}</p>
          ) : (
            <p className="note-snippet" style={{ fontStyle: 'italic' }}>(No content)</p>
          )}
          <div className="note-meta">
            <span className="chip">Updated {formatDate(n.updatedAt || n.createdAt)}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
