import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  ParseIntPipe,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { WordsService } from './words.service.js';
import { PartialType } from '@nestjs/swagger';
import {
  IsArray,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateWordDto {
  @IsString()
  @IsNotEmpty()
  original: string;

  @IsString()
  @IsOptional()
  definition?: string;

  @IsString()
  @IsNotEmpty()
  translation: string;

  @IsInt()
  @IsOptional()
  rating?: number;

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  cardsetIds?: number[];
}

export class UpdateWordDto extends PartialType(CreateWordDto) {}

@Controller('words')
export class WordsController {
  constructor(private readonly wordsService: WordsService) {}

  @Get()
  findAll(@Query('cardsetId') cardsetId?: string) {
    const parsedCardsetId =
      cardsetId !== undefined && cardsetId !== ''
        ? Number(cardsetId)
        : undefined;
    return this.wordsService.findAll(parsedCardsetId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.wordsService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateWordDto) {
    return this.wordsService.create(body);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateWordDto) {
    return this.wordsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.wordsService.remove(id);
  }
}
