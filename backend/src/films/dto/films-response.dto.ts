import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FilmResponseDto } from './film-response.dto';
import { ApiListResponseDto } from '../../common/dto/api-list-response.dto';

export class FilmsResponseDto extends ApiListResponseDto<FilmResponseDto> {
  @ValidateNested({ each: true })
  @Type(() => FilmResponseDto)
  items: FilmResponseDto[];
}
