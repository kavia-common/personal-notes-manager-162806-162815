import React, { useEffect, useMemo, useState } from 'react';
import { useNotesContext } from '../context/NotesContext';

/**
 * NoteForm supports both creation and editing of notes.
 */
export function NoteForm({ noteId, onDone, onCancel }) {
  const { getNote, createNote, updateNote } = useNotesContext();
  const isEdit = Boolean(noteId);

  const existing = useMemo(() => (noteId ? getNote(noteId) : null), [noteId, getNote]);
  const [title, setTitle] = useState(existing?.title || '');
  const [content, setContent] = useState(existing?.content || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (existing) {
      setTitle(existing.title || '');
      setContent(existing.content || '');
    }
  }, [existing?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const t = title.trim();
    if (!t) {
      setError('Title is required');
      return;
    }
    setSaving(true);
    try {
      if (isEdit) {
        const updated = await updateNote(noteId, { title, content });
        onDone && onDone(updated.id);
      } else {
        const created = await createNote({ title, content });
        setTitle('');
        setContent('');
        onDone && onDone(created.id);
      }
    } catch (err) {
      setError(err?.message || 'Failed to save note');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit} aria-label={isEdit ? 'Edit note' : 'Create note'}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800 }}>
          {isEdit ? 'Edit Note' : 'New Note'}
        </h3>
        <div className="toolbar">
          <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Create'}
          </button>
        </div>
      </div>

      {error && (
        <div style={{ color: '#b42318', background: '#fee2e2', border: '1px solid #fecaca', padding: 10, borderRadius: 10 }}>
          {error}
        </div>
      )}

      <label style={{ fontSize: 12, color: '#6b7280' }} htmlFor="note-title">Title</label>
      <input
        id="note-title"
        className="input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
      />

      <label style={{ fontSize: 12, color: '#6b7280' }} htmlFor="note-content">Content</label>
      <textarea
        id="note-content"
        className="textarea"
        placeholder="Write your note here…"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </form>
  );
}
