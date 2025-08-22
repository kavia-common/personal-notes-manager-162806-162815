import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { notesService } from '../services/notesService';

const NotesContext = createContext(null);

export function useNotesContext() {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotesContext must be used within NotesProvider');
  return ctx;
}

/**
 * NotesProvider loads notes and provides CRUD operations to children.
 */
export function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await notesService.list();
      setNotes(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // PUBLIC_INTERFACE
  const createNote = useCallback(async (payload) => {
    /**
     * Create a new note.
     * payload: { title: string, content: string }
     * returns created note
     */
    const created = await notesService.create(payload);
    setNotes((prev) => [created, ...prev]);
    return created;
  }, []);

  // PUBLIC_INTERFACE
  const updateNote = useCallback(async (id, payload) => {
    /**
     * Update an existing note by id.
     * payload: { title?: string, content?: string }
     * returns updated note
     */
    const updated = await notesService.update(id, payload);
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    return updated;
  }, []);

  // PUBLIC_INTERFACE
  const deleteNote = useCallback(async (id) => {
    /**
     * Delete a note by id.
     * returns true on success
     */
    await notesService.remove(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
    return true;
  }, []);

  // PUBLIC_INTERFACE
  const getNote = useCallback(
    (id) => {
      /**
       * Get a note by id from local state.
       */
      return notes.find((n) => n.id === id) || null;
    },
    [notes]
  );

  const value = useMemo(
    () => ({
      notes,
      loading,
      reload: load,
      createNote,
      updateNote,
      deleteNote,
      getNote,
    }),
    [notes, loading, load, createNote, updateNote, deleteNote, getNote]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}
