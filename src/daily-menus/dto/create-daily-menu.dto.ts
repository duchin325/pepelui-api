import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString } from 'class-validator';

export class CreateDailyMenuDto {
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

  @IsBoolean()
  @IsOptional()
  active?: boolean = true;
}
