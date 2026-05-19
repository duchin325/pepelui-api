import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { CreateExtraGroupDto } from './create-extra-group.dto';
import { CreateIngredientDto } from './create-ingredient.dto';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  emoji: string;

  @IsInt()
  @IsPositive()
  price: number;

  @IsUUID()
  categoryId: string;

  @IsBoolean()
  @IsOptional()
  available?: boolean = true;

  @IsString()
  @IsUrl()
  @IsOptional()
  imageUrl?: string;

  @IsInt()
  @IsOptional()
  sortOrder?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateIngredientDto)
  @IsOptional()
  ingredients?: CreateIngredientDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateExtraGroupDto)
  @IsOptional()
  extraGroups?: CreateExtraGroupDto[];
}
