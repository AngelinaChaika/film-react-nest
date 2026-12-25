import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ScheduleResponseDto } from './schedule-response.dto';
import { ApiListResponseDto } from '../../common/dto/api-list-response.dto';

export class SchedulesResponseDto extends ApiListResponseDto<ScheduleResponseDto> {
  @ValidateNested({ each: true })
  @Type(() => ScheduleResponseDto)
  items: ScheduleResponseDto[];
}
