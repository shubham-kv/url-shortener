import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { TokenModule } from '@modules/token';
import { ShortURLController } from './ShortURLController';
import { ShortURLService } from './ShortURLService';

import { ShortURL } from './entities';

@Module({
  imports: [TypeOrmModule.forFeature([ShortURL]), TokenModule],
  controllers: [ShortURLController],
  providers: [ShortURLService],
})
export class ShortURLModule {}
