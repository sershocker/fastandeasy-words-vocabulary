// src/cardsets/dto/cardset.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateCardsetDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  color?: string;

  @IsString()
  @IsOptional()
  icon?: string;
}

export class UpdateCardsetDto extends PartialType(CreateCardsetDto) {
  @IsInt()
  @Min(0)
  @IsOptional()
  rating?: number;
}
