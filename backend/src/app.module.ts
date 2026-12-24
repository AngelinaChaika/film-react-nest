import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { FilmsModule } from './films/films.module';
import { OrderModule } from './order/order.module';
import { RepositoryModule } from './repository/repository.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
    }),
    FilmsModule,
    OrderModule,
    RepositoryModule,
  ],
})
export class AppModule {}
