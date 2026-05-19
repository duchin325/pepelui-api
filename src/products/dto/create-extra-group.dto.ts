import { ExtraType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateExtraOptionDto } from './create-extra-option.dto';

export class CreateExtraGroupDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(ExtraType)
  type: ExtraType;

  @IsBoolean()
  @IsOptional()
  required?: boolean;

  @IsInt()
  @IsOptional()
  sortOrder?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateExtraOptionDto)
  options: CreateExtraOptionDto[];
}
