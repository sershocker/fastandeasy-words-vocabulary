import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  ParseIntPipe,
  Param,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CardsetsService } from './cardsets.service.js';
import { CreateCardsetDto, UpdateCardsetDto } from './dto/cardset.dto.js';

@Controller('cardsets')
export class CardsetsController {
  constructor(private readonly cardsetsService: CardsetsService) {}

  @Get()
  findAll() {
    return this.cardsetsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cardsetsService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateCardsetDto) {
    return this.cardsetsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateCardsetDto) {
    return this.cardsetsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cardsetsService.remove(id);
  }
}
