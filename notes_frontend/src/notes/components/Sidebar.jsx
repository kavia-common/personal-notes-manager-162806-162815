import React from 'react';

/**
 * Sidebar shows brand and primary action buttons.
 */
export function Sidebar({ onCreateNew }) {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <div className="brand" aria-label="App brand">
        <span className="brand__dot" />
        <div className="brand__title">Personal Notes</div>
      </div>

      <button className="btn primary" onClick={onCreateNew} aria-label="Create new note">
        + New Note
      </button>

      <div className="nav-section" aria-label="Navigation">
        <div className="nav-link" role="link" aria-disabled="true">
          📝 All Notes
        </div>
        <div className="nav-link" role="link" aria-disabled="true">
          ⭐ Favorites (coming soon)
        </div>
      </div>

      <div style={{ marginTop: 'auto', fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
        <div>Theme: Light</div>
        <div style={{ opacity: 0.7 }}>Colors: Primary, Secondary, Accent</div>
      </div>
    </aside>
  );
}
