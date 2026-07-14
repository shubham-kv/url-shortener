import { Module } from '@nestjs/common';
import { ShortURLController } from './ShortURLController';
import { ShortURLService } from './ShortURLService';

@Module({
  controllers: [ShortURLController],
  providers: [ShortURLService],
})
export class ShortURLModule {}
