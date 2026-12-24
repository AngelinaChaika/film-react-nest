import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsArray,
  IsUUID,
  IsDateString,
  IsInt,
} from 'class-validator';

export class ScheduleResponseDto {
  @IsOptional()
  @IsNotEmpty()
  @IsString()
  @IsUUID()
  id?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsDateString()
  daytime?: string;

  @IsOptional()
  @IsNotEmpty()
  @IsInt()
  hall?: number;

  @IsOptional()
  @IsInt()
  rows?: number;

  @IsOptional()
  @IsInt()
  seats?: number;

  @IsOptional()
  @IsNumber()
  price?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  taken?: string[];
}
