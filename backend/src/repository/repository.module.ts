import { Module } from '@nestjs/common';
// import { FilmsMemoryRepo } from './films-memory.repository';
import { FilmsMongoRepo } from './films-mongo.repository';
import { FILMS_REPOSITORY } from './repository.constants';
import { AppConfigModule } from '../config/app-config.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AppConfig } from 'src/config/app.config.provider';
import { Film, FilmSchema } from './schemas/film.schema';

@Module({
  providers: [
    {
      provide: FILMS_REPOSITORY,
      useClass: FilmsMongoRepo,
    },
  ],
  exports: [FILMS_REPOSITORY],
  imports: [
    AppConfigModule,
    MongooseModule.forRootAsync({
      imports: [AppConfigModule],
      inject: ['CONFIG'],
      useFactory: (config: AppConfig) => ({
        uri: config.database.url,
      }),
    }),
    MongooseModule.forFeature([
      {
        name: Film.name,
        schema: FilmSchema,
      },
    ]),
  ],
})
export class RepositoryModule {}
