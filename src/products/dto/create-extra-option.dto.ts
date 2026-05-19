import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateExtraOptionDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @IsOptional()
  price?: number = 0;

  @IsInt()
  @IsOptional()
  sortOrder?: number;
}
