import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { OrderRequestDto } from './dto/order-request.dto';
import { OrderResponseDto } from './dto/order-response.dto';
import { randomUUID } from 'node:crypto';
import { FILMS_REPOSITORY } from 'src/repository/repository.constants';
import { IFilmsRepository } from 'src/repository/interfaces/films-repository.interface';
import { SelectedTicket } from 'src/common/types/selected-ticket.type';

@Injectable()
export class OrderService {
  constructor(
    @Inject(FILMS_REPOSITORY)
    private readonly filmsRepo: IFilmsRepository,
  ) {}
  async createOrder(dto: OrderRequestDto): Promise<OrderResponseDto> {
    const selectedTickets: SelectedTicket[] = [];
    for (const ticket of dto.tickets) {
      const selectedSeat = `${ticket.row}:${ticket.seat}`;
      const ticketKey: SelectedTicket = {
        film: ticket.film,
        session: ticket.session,
        seat: selectedSeat,
      };
      const isDuplicate = selectedTickets.some(
        (item) =>
          item.film === ticketKey.film &&
          item.session === ticketKey.session &&
          item.seat === ticketKey.seat,
      );
      if (isDuplicate) {
        throw new BadRequestException('Выбранные места в заказе совпадают');
      } else {
        selectedTickets.push(ticketKey);
      }
      const filmByTicket = await this.filmsRepo.getFilmById(ticket.film);
      if (!filmByTicket) {
        throw new BadRequestException('Фильм не найден');
      }
      const selectedSession = filmByTicket.schedule.find(
        (session) => session.id === ticket.session,
      );
      if (!selectedSession) {
        throw new BadRequestException('Сеанс не найден');
      }
      if (
        ticket.row > selectedSession.rows ||
        ticket.seat > selectedSession.seats
      ) {
        throw new BadRequestException('Данного места не существует');
      }
      const isSeatBusy = selectedSession.taken.includes(selectedSeat);
      if (isSeatBusy) {
        throw new BadRequestException(`Место ${selectedSeat} занято`);
      }
      if (ticket.price !== selectedSession.price) {
        throw new BadRequestException(
          `Сеанса с данной стоимостью не существует`,
        );
      }
      if (Date.parse(ticket.daytime) !== Date.parse(selectedSession.daytime)) {
        throw new BadRequestException(`Сеанса в данное время не существует`);
      }
    }

    const isBookingSuccessful =
      await this.filmsRepo.saveBooking(selectedTickets);
    if (!isBookingSuccessful) {
      throw new BadRequestException(
        'Ошибка сохранения данных выбранных билетов',
      );
    }

    const ticketsWithUuid = dto.tickets.map((ticket) => {
      const id = randomUUID();
      return {
        ...ticket,
        id: id,
      };
    });

    return {
      total: dto.tickets.length,
      items: ticketsWithUuid,
    };
  }
}
