import { Module } from '@nestjs/common';
import { WordsController } from './words.controller.js';
import { WordsService } from './words.service.js';
import { CardsetsModule } from '../cardsets/cardsets.module.js';

@Module({
  imports: [CardsetsModule],
  controllers: [WordsController],
  providers: [WordsService],
})
export class WordsModule {}
