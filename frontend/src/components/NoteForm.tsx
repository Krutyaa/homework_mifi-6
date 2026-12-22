import { useState, type FormEvent } from 'react';

interface NoteFormProps {
  onAdd: (title: string, content: string) => void;
}

export default function NoteForm({ onAdd }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanContent = content.trim();
    if (!cleanTitle) { setError('Введите название заметки'); return; }
    if (!cleanContent) { setError('Введите текст заметки'); return; }
    onAdd(cleanTitle, cleanContent);
    setTitle('');
    setContent('');
    setError('');
  }

  return <form className="note-form panel" onSubmit={handleSubmit}>
    <div className="section-heading">
      <div><p className="eyebrow">НОВАЯ ЗАПИСЬ</p><h2>Создать заметку</h2></div>
      <span className="heading-icon" aria-hidden="true">＋</span>
    </div>
    <label htmlFor="note-title">Название</label>
    <input id="note-title" value={title} onChange={e => setTitle(e.target.value)} placeholder="Например, идеи для проекта" maxLength={80}/>
    <label htmlFor="note-content">Текст заметки</label>
    <textarea id="note-content" value={content} onChange={e => setContent(e.target.value)} placeholder="Запишите важную мысль..." rows={5} maxLength={1000}/>
    {error && <p className="form-error" role="alert">{error}</p>}
    <button className="primary-button" type="submit">Добавить заметку</button>
  </form>;
}