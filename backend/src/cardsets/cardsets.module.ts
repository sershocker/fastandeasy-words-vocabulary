import { Module } from '@nestjs/common';
import { CardsetsService } from './cardsets.service.js';
import { WordsController } from '../words/words.controller.js';
import { CardsetsController } from './cardsets.controller.js';

@Module({
  controllers: [CardsetsController],
  providers: [CardsetsService],
  exports: [CardsetsService],
})
export class CardsetsModule {}
