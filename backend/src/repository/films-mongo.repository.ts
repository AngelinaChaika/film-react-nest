import { Injectable } from '@nestjs/common';
import { IFilmsRepository } from './interfaces/films-repository.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Film } from './schemas/film.schema';
import { Model } from 'mongoose';
import { SelectedTicket } from 'src/common/types/selected-ticket.type';

@Injectable()
export class FilmsMongoRepo implements IFilmsRepository {
  constructor(
    @InjectModel(Film.name)
    private readonly filmModel: Model<Film>,
  ) {}

  async getFilms(): Promise<Film[]> {
    return await this.filmModel.find().select('-_id -__v').lean();
  }

  async getFilmById(id: string): Promise<Film | undefined> {
    const filmById = await this.filmModel
      .findOne({ id: id })
      .select('-_id -__v')
      .lean();
    return filmById ?? undefined;
  }

  async saveBooking(selectedTickets: SelectedTicket[]): Promise<boolean> {
    const bookedTickets: SelectedTicket[] = [];

    const rollback = async (): Promise<void> => {
      for (const ticket of bookedTickets) {
        await this.filmModel
          .updateOne(
            {
              id: ticket.film,
              'schedule.id': ticket.session,
            },
            {
              $pull: {
                'schedule.$.taken': ticket.seat,
              },
            },
          )
          .exec();
      }
    };

    try {
      for (const ticket of selectedTickets) {
        const result = await this.filmModel
          .updateOne(
            {
              id: ticket.film,
              schedule: {
                $elemMatch: {
                  id: ticket.session,
                  taken: { $nin: [ticket.seat] },
                },
              },
            },
            {
              $addToSet: {
                'schedule.$.taken': ticket.seat,
              },
            },
          )
          .exec();

        if (result.modifiedCount !== 1) {
          break;
        }

        bookedTickets.push(ticket);
      }
    } catch (error) {
      await rollback();
      throw error;
    }

    if (bookedTickets.length !== selectedTickets.length) {
      await rollback();
      return false;
    }

    return true;
  }
}
