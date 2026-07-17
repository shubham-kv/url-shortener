import { Module } from '@nestjs/common';
import { TokenService } from './TokenService';

@Module({
  providers: [TokenService],
  exports: [TokenService],
})
export class TokenModule {}
