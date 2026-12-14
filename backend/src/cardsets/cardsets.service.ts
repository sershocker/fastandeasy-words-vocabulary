import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCardsetDto, UpdateCardsetDto } from './dto/cardset.dto.js';

@Injectable()
export class CardsetsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.cardset.findMany({
      include: {
        _count: {
          select: { words: true }, // Удобно для отображения счетчика слов в LeftSidebar
        },
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const cardset = await this.prisma.cardset.findUnique({
      where: { id },
      include: {
        words: true, // Подгружаем все слова, относящиеся к этому набору
      },
    });

    if (!cardset) {
      throw new NotFoundException(`Cardset with ID ${id} not found`);
    }

    return cardset;
  }

  async create(dto: CreateCardsetDto) {
    return this.prisma.cardset.create({
      data: {
        ...dto,
        rating: 0,
      },
    });
  }

  async update(id: number, dto: UpdateCardsetDto) {
    // Проверяем существование записи перед обновлением, чтобы вернуть чистый 404 вместо ошибки Prisma P2025
    await this.ensureExists(id);

    return this.prisma.cardset.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.ensureExists(id);

    return this.prisma.cardset.delete({
      where: { id },
    });
  }

  private async ensureExists(id: number): Promise<void> {
    const exists = await this.prisma.cardset.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!exists) {
      throw new NotFoundException(`Cardset with ID ${id} not found`);
    }
  }

  async recalculateRating(cardsetId: number): Promise<number> {
    // Проверяем существование набора
    await this.ensureExists(cardsetId);

    // База сама считает среднее арифметическое на уровне SQL
    const aggregation = await this.prisma.word.aggregate({
      where: { cardsetId },
      _avg: {
        rating: true,
      },
    });

    // Если слов в наборе нет, _avg.rating вернет null -> ставим 0
    // Округляем до целого, так как в схеме Cardset.rating имеет тип Int
    const newRating = aggregation._avg.rating
      ? Math.round(aggregation._avg.rating)
      : 0;

    await this.prisma.cardset.update({
      where: { id: cardsetId },
      data: { rating: newRating },
    });

    return newRating;
  }
}
