import { Injectable } from '@nestjs/common';
import type { CreateNoteDto, Note } from './note.types';

@Injectable()
export class ItemsService {
  private readonly notes: Note[] = [];
  private nextId = 1;

  findAll(): Note[] {
    return [...this.notes];
  }

  create(data: CreateNoteDto): Note {
    const note: Note = {
      id: this.nextId++,
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };

    this.notes.unshift(note);
    return note;
  }
}