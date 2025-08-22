import React from 'react';
import { NotesApp } from './notes/NotesApp';
import './App.css';

/**
 * Root App which renders the NotesApp.
 * We keep this thin to preserve CRA structure and tests.
 */
function App() {
  return <NotesApp />;
}

export default App;
