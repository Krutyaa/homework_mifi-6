import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
}

export function NoteList({ notes }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="status-card empty-state">
        <span className="empty-icon">✎</span>
        <h3>Пока здесь пусто</h3>
        <p>Создайте первую заметку — она появится здесь.</p>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <article className="note-card" key={note.id}>
          <div className="note-card-top">
            <span className="note-dot" />
            <time dateTime={note.createdAt}>
              {new Date(note.createdAt).toLocaleString('ru-RU', {
                day: '2-digit',
                month: 'long',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </time>
          </div>
          <h3>{note.title}</h3>
          <p>{note.content}</p>
        </article>
      ))}
    </div>
  );
}