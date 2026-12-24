import { ValidateNested } from 'class-validator';
import { ApiListResponseDto } from 'src/common/dto/api-list-response.dto';
import { TicketResponseDto } from './ticket-response.dto';
import { Type } from 'class-transformer';

export class OrderResponseDto extends ApiListResponseDto<TicketResponseDto> {
  @ValidateNested({ each: true })
  @Type(() => TicketResponseDto)
  items: TicketResponseDto[];
}
