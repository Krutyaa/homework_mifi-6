import { useState, type FormEvent } from 'react';
import type { CreateNoteDto } from '../types';

interface NoteFormProps {
  onSubmit: (note: CreateNoteDto) => Promise<void>;
  isSaving: boolean;
}

export function NoteForm({ onSubmit, isSaving }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [validationError, setValidationError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) {
      setValidationError('Заполните заголовок и текст заметки.');
      return;
    }

    setValidationError('');
    try {
      await onSubmit({ title: title.trim(), content: content.trim() });
      setTitle('');
      setContent('');
    } catch {
      // Ошибка сохранения отображается в компоненте App.
    }
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-icon">✦</span>
        <div>
          <p className="eyebrow">CAPTURE A THOUGHT</p>
          <h2>Новая заметка</h2>
        </div>
      </div>
      <label htmlFor="note-title">Заголовок</label>
      <input
        id="note-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="О чём хотите записать?"
        maxLength={100}
      />
      <label htmlFor="note-content">Текст заметки</label>
      <textarea
        id="note-content"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="Запишите свою мысль…"
        rows={4}
        maxLength={2000}
      />
      {validationError && <p className="validation-error" role="alert">{validationError}</p>}
      <button className="submit-button" type="submit" disabled={isSaving}>
        {isSaving ? 'Сохраняем…' : 'Добавить заметку'} <span>↗</span>
      </button>
    </form>
  );
}