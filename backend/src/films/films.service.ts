import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { FILMS_REPOSITORY } from 'src/repository/repository.constants';
import { IFilmsRepository } from 'src/repository/interfaces/films-repository.interface';
import { FilmsResponseDto } from './dto/films-response.dto';
import { SchedulesResponseDto } from './dto/schedules-response.dto';

@Injectable()
export class FilmsService {
  constructor(
    @Inject(FILMS_REPOSITORY)
    private readonly filmsRepo: IFilmsRepository,
  ) {}

  async getFilms(): Promise<FilmsResponseDto> {
    const filmsFromRepo = await this.filmsRepo.getFilms();
    const filmsWithoutSchedule = filmsFromRepo.map((film) => {
      const { schedule, ...rest } = film;
      return rest;
    });
    const response = {
      total: filmsFromRepo.length,
      items: filmsWithoutSchedule,
    };
    return response;
  }

  async findScheduleByFilmId(id: string): Promise<SchedulesResponseDto> {
    const film = await this.filmsRepo.getFilmById(id);
    if (film === undefined) {
      throw new NotFoundException('Фильм не найден');
    }

    return {
      total: film.schedule.length,
      items: film.schedule,
    };
  }
}
