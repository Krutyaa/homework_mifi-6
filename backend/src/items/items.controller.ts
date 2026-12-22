import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service';
import type { CreateNoteDto } from './note.types';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body: CreateNoteDto) {
    if (
      typeof body?.title !== 'string' ||
      typeof body?.content !== 'string' ||
      !body.title.trim() ||
      !body.content.trim()
    ) {
      throw new BadRequestException('Заголовок и текст заметки не должны быть пустыми.');
    }

    return this.itemsService.create({
      title: body.title.trim(),
      content: body.content.trim(),
    });
  }
}