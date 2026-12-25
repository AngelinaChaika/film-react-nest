import {
  IsString,
  IsUUID,
  IsNotEmpty,
  IsDateString,
  IsInt,
  IsNumber,
  Min,
} from 'class-validator';

export class TicketDto {
  @IsNotEmpty()
  @IsString()
  @IsUUID()
  film: string;

  @IsNotEmpty()
  @IsString()
  @IsUUID()
  session: string;

  @IsNotEmpty()
  @IsDateString()
  daytime: string;

  @IsInt()
  @Min(1)
  row: number;

  @IsInt()
  @Min(1)
  seat: number;

  @IsNumber()
  @Min(1)
  price: number;
}
