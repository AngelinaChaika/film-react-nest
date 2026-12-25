import { IsString, IsUUID, IsNotEmpty } from 'class-validator';
import { TicketDto } from './ticket.dto';

export class TicketResponseDto extends TicketDto {
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  id: string;
}
