import { Film } from './film.type';

type FilmWithoutSchedule = Omit<Film, 'schedule'>;

export type Films = {
  total: number;
  items: FilmWithoutSchedule[];
};
