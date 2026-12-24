import { Module } from '@nestjs/common';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';
import { RepositoryModule } from 'src/repository/repository.module';

@Module({
  controllers: [FilmsController],
  providers: [FilmsService],
  imports: [RepositoryModule],
})
export class FilmsModule {}
