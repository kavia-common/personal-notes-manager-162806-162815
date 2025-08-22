const API_BASE = process.env.REACT_APP_NOTES_API || '';

const STORAGE_KEY = 'notes.app.items.v1';

// Basic uuid generator for local mode
function uuid() {
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function nowISO() {
  return new Date().toISOString();
}

function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function saveLocal(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

async function request(path, options = {}) {
  if (!API_BASE) {
    // Local mode: simulate latency
    await new Promise((r) => setTimeout(r, 80));
    return { ok: true, json: async () => ({ ok: true }) };
  }
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  return res;
}

// PUBLIC_INTERFACE
export const notesService = {
  /** List all notes, newest first. */
  async list() {
    if (!API_BASE) {
      const items = loadLocal().sort((a, b) => (b.updatedAt || b.createdAt).localeCompare(a.updatedAt || a.createdAt));
      return items;
    }
    const res = await request('/notes');
    if (!res.ok) throw new Error('Failed to list notes');
    return res.json();
  },

  /** Create a note with title and content. */
  async create({ title, content }) {
    const trimmedTitle = (title || '').trim();
    const trimmedContent = (content || '').trim();
    if (!trimmedTitle) throw new Error('Title is required');

    if (!API_BASE) {
      const items = loadLocal();
      const item = {
        id: uuid(),
        title: trimmedTitle,
        content: trimmedContent,
        createdAt: nowISO(),
        updatedAt: nowISO(),
      };
      const next = [item, ...items];
      saveLocal(next);
      return item;
    }

    const res = await request('/notes', {
      method: 'POST',
      body: JSON.stringify({ title: trimmedTitle, content: trimmedContent }),
    });
    if (!res.ok) throw new Error('Failed to create note');
    return res.json();
  },

  /** Get a single note by id. */
  async get(id) {
    if (!API_BASE) {
      const items = loadLocal();
      return items.find((n) => n.id === id) || null;
    }
    const res = await request(`/notes/${id}`);
    if (!res.ok) throw new Error('Failed to fetch note');
    return res.json();
  },

  /** Update a note by id. */
  async update(id, { title, content }) {
    if (!API_BASE) {
      const items = loadLocal();
      const idx = items.findIndex((n) => n.id === id);
      if (idx === -1) throw new Error('Note not found');
      const updated = {
        ...items[idx],
        title: title !== undefined ? title : items[idx].title,
        content: content !== undefined ? content : items[idx].content,
        updatedAt: nowISO(),
      };
      const next = [...items];
      next[idx] = updated;
      saveLocal(next);
      return updated;
    }

    const res = await request(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content }),
    });
    if (!res.ok) throw new Error('Failed to update note');
    return res.json();
  },

  /** Delete a note by id. */
  async remove(id) {
    if (!API_BASE) {
      const items = loadLocal();
      const next = items.filter((n) => n.id !== id);
      saveLocal(next);
      return true;
    }
    const res = await request(`/notes/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete note');
    return true;
  },
};
