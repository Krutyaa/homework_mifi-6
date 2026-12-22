import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import type { Note } from './types';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  function addNote(title: string, content: string) {
    const note: Note = { id: Date.now(), title, content, createdAt: new Date().toISOString() };
    setNotes(current => [note, ...current]);
  }
  return <main className="app-shell">
    <header className="topbar"><a className="brand" href="/"><span className="brand-icon">N</span><span>notely</span></a><span className="topbar-caption">Личное пространство идей</span></header>
    <section className="hero"><div><p className="eyebrow">ВАШИ МЫСЛИ — В ПОРЯДКЕ</p><h1>Место для важных<br/><span>заметок.</span></h1><p className="hero-description">Сохраняйте идеи, планы и мысли в одном удобном месте.</p></div><div className="hero-decoration" aria-hidden="true"><span className="decoration-sheet sheet-back"/><span className="decoration-sheet sheet-front">✎</span></div></section>
    <div className="content-layout"><aside><NoteForm onAdd={addNote}/><p className="hint">На этом этапе заметки хранятся в состоянии React и исчезают при обновлении страницы.</p></aside><NoteList notes={notes}/></div>
    <footer>notely · Учебный проект</footer>
  </main>;
}