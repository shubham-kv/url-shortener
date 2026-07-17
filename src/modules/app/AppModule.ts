import { Module } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';

import { CoreConfigModule } from '@config/core';
import { DbModule, ShortURLModule, TokenModule } from '@modules/index';

import { GlobalExceptionFilter } from '@shared/exception-filters';
import { SuccessResponseWrapper } from '@shared/interceptors';

@Module({
  imports: [CoreConfigModule, DbModule, ShortURLModule, TokenModule],
  providers: [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: SuccessResponseWrapper },
  ],
})
export class AppModule {}
