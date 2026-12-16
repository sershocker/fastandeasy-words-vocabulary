import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWordDto, UpdateWordDto } from './words.controller.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CardsetsService } from '../cardsets/cardsets.service.js';

@Injectable()
export class WordsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cardsetsService: CardsetsService,
  ) {}

  async findAll(cardsetId?: number) {
    return this.prisma.word.findMany({
      where:
        cardsetId !== undefined && !Number.isNaN(cardsetId)
          ? {
              cardsets: {
                some: { id: cardsetId },
              },
            }
          : undefined,
      include: {
        cardsets: true,
      },
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {
    const word = await this.prisma.word.findUnique({
      where: { id },
      include: {
        cardsets: true,
      },
    });

    if (!word) {
      throw new NotFoundException(`Word with id=${id} not found`);
    }

    return word;
  }

  async create(obj: CreateWordDto) {
    const { cardsetIds, ...wordData } = obj;

    const createdWord = await this.prisma.word.create({
      data: {
        ...wordData,
        rating: wordData.rating ?? 0,
        ...(cardsetIds && cardsetIds.length > 0
          ? {
              cardsets: {
                connect: cardsetIds.map((id) => ({ id })),
              },
            }
          : {}),
      },
      include: {
        cardsets: true,
      },
    });

    if (createdWord.cardsets.length > 0) {
      await Promise.all(
        createdWord.cardsets.map((set) =>
          this.cardsetsService.recalculateRating(set.id),
        ),
      );
    }

    return createdWord;
  }

  async update(id: number, obj: UpdateWordDto) {
    const existingWord = await this.findOne(id);
    const { cardsetIds, ...wordData } = obj;

    const previousSetIds = existingWord.cardsets.map((set) => set.id);

    const updatedWord = await this.prisma.word.update({
      where: { id },
      data: {
        ...wordData,
        ...(cardsetIds !== undefined
          ? {
              cardsets: {
                set: cardsetIds.map((setId) => ({ id: setId })),
              },
            }
          : {}),
      },
      include: {
        cardsets: true,
      },
    });

    const currentSetIds = updatedWord.cardsets.map((set) => set.id);
    const affectedSetIds = Array.from(
      new Set([...previousSetIds, ...currentSetIds]),
    );

    if (affectedSetIds.length > 0) {
      await Promise.all(
        affectedSetIds.map((setId) =>
          this.cardsetsService.recalculateRating(setId),
        ),
      );
    }

    return {
      message: 'Words data was updated',
      word: updatedWord,
    };
  }

  async remove(id: number) {
    const word = await this.findOne(id);
    const affectedSetIds = word.cardsets.map((set) => set.id);

    await this.prisma.word.delete({ where: { id } });

    if (affectedSetIds.length > 0) {
      await Promise.all(
        affectedSetIds.map((setId) =>
          this.cardsetsService.recalculateRating(setId),
        ),
      );
    }
  }
}
