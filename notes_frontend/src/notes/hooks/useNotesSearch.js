import { useEffect, useMemo, useState } from 'react';
import { useNotesContext } from '../context/NotesContext';

function normalize(s) {
  return (s || '').toLowerCase();
}

/**
 * useNotesSearch searches notes by title/content and returns scored results.
 */
export function useNotesSearch(query) {
  const { notes } = useNotesContext();
  const [result, setResult] = useState({ items: notes, query: '' });

  useEffect(() => {
    const q = normalize(query);
    if (!q) {
      setResult({ items: notes, query: '' });
      return;
    }
    const items = notes
      .map((n) => {
        const title = normalize(n.title);
        const content = normalize(n.content);
        let score = 0;
        if (title.includes(q)) score += 2;
        if (content.includes(q)) score += 1;
        return { n, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.n);
    setResult({ items, query: q });
  }, [query, notes]);

  return result;
}
