import { Controller, Get, Param } from '@nestjs/common';
import { FilmsService } from './films.service';
import { FilmsResponseDto } from './dto/films-response.dto';
import { SchedulesResponseDto } from './dto/schedules-response.dto';

@Controller('films')
export class FilmsController {
  constructor(private readonly filmsService: FilmsService) {}

  @Get()
  getFilms(): Promise<FilmsResponseDto> {
    const films = this.filmsService.getFilms();
    return films;
  }

  @Get(':id/schedule')
  findScheduleByFilmId(@Param('id') id: string): Promise<SchedulesResponseDto> {
    return this.filmsService.findScheduleByFilmId(id);
  }
}
