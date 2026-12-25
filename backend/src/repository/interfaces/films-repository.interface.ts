import { SelectedTicket } from 'src/common/types/selected-ticket.type';
import { Film } from 'src/films/types/film.type';

export interface IFilmsRepository {
  getFilms(): Promise<Film[]>;
  getFilmById(id: string): Promise<Film | undefined>;
  saveBooking(selectedTickets: SelectedTicket[]): Promise<boolean>;
}
