import { useEffect, useState } from 'react';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import type { CreateNoteDto, Note } from './types';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  async function loadNotes() {
    setIsLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error(`Сервер вернул ошибку ${response.status}`);
      }
      const data: Note[] = await response.json();
      setNotes(data);
    } catch {
      setLoadError('Не удалось загрузить заметки. Проверьте, запущен ли сервер.');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadNotes();
  }, []);

  async function handleCreateNote(noteData: CreateNoteDto) {
    setIsSaving(true);
    setSaveError('');
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(noteData),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || `Ошибка ${response.status}`);
      }

      const createdNote: Note = await response.json();
      setNotes((currentNotes) => [createdNote, ...currentNotes]);
    } catch {
      setSaveError('Не удалось сохранить заметку. Проверьте соединение с сервером.');
      throw new Error('Не удалось сохранить заметку');
    } finally {
      setIsSaving(false);
    }
  }

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase('ru-RU');
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`.toLocaleLowerCase('ru-RU').includes(normalizedQuery),
  );

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-mark">N</div>
        <p className="eyebrow">YOUR PERSONAL SPACE</p>
        <h1>Notely</h1>
        <p className="hero-description">Место, где мысли обретают форму.</p>
      </header>

      <section className="workspace">
        <NoteForm onSubmit={handleCreateNote} isSaving={isSaving} />
        {saveError && <p className="error-message" role="alert">{saveError}</p>}

        <div className="notes-heading">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h2>Мои заметки</h2>
          </div>
          <span className="note-count">{notes.length}</span>
        </div>

        {!isLoading && !loadError && notes.length > 0 && (
          <div className="search-row">
            <input
              aria-label="Поиск по заметкам"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Поиск по заголовку или тексту…"
            />
            <span>{filteredNotes.length} из {notes.length}</span>
            {searchQuery && (
              <button
                className="clear-search-button"
                type="button"
                onClick={() => setSearchQuery('')}
              >
                Очистить
              </button>
            )}
          </div>
        )}

        {isLoading ? (
          <div className="status-card" role="status">Загружаем заметки…</div>
        ) : loadError ? (
          <div className="status-card error-card" role="alert">
            <p>{loadError}</p>
            <button className="retry-button" onClick={() => void loadNotes()}>Повторить</button>
          </div>
        ) : normalizedQuery && filteredNotes.length === 0 ? (
          <div className="status-card empty-state">
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить поисковый запрос.</p>
          </div>
        ) : (
          <NoteList notes={filteredNotes} />
        )}
      </section>
      <footer>NOTELY <span>·</span> YOUR IDEAS, IN ONE PLACE</footer>
    </main>
  );
}