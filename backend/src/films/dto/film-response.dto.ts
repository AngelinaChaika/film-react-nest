import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsArray,
  IsUUID,
  Max,
  Min,
  ArrayNotEmpty,
  Matches,
} from 'class-validator';

export class FilmResponseDto {
  @IsNotEmpty()
  @IsString()
  @IsUUID()
  id: string;

  @IsOptional()
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  @Max(10)
  rating?: number;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  director?: string;

  @IsOptional()
  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  title?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  about?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @Matches(/^\/[a-zA-Z0-9_-]+\.jpg$/)
  image?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @Matches(/^\/[a-zA-Z0-9_-]+\.jpg$/)
  cover?: string;
}
