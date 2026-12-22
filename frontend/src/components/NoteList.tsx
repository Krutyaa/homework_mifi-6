import type { Note } from '../types';

interface NoteListProps { notes: Note[]; }

export default function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) return <section className="empty-state panel" aria-live="polite">
    <div className="empty-icon" aria-hidden="true">✎</div><h2>Пока заметок нет</h2><p>Добавьте первую заметку с помощью формы.</p>
  </section>;

  return <section className="notes-section" aria-label="Список заметок">
    <div className="section-heading list-heading"><div><p className="eyebrow">ВАША КОЛЛЕКЦИЯ</p><h2>Все заметки <span className="count">{notes.length}</span></h2></div></div>
    <div className="notes-grid">{notes.map(note => <article className="note-card" key={note.id}>
      <div className="note-card-top"><span className="note-mark" aria-hidden="true">✦</span><time dateTime={note.createdAt}>{new Date(note.createdAt).toLocaleString('ru-RU', {day:'2-digit',month:'long',hour:'2-digit',minute:'2-digit'})}</time></div>
      <h3>{note.title}</h3><p>{note.content}</p>
    </article>)}</div>
  </section>;
}