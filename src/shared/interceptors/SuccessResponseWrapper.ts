import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { SUCCESS_MESSAGE } from '@shared/decorators';
import type { SuccessResponse } from '@shared/types/response';

@Injectable()
export class SuccessResponseWrapper<T> implements NestInterceptor<
  T,
  SuccessResponse<T>
> {
  constructor(private readonly reflector: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<SuccessResponse<T>> | Promise<Observable<SuccessResponse<T>>> {
    const message =
      this.reflector.get<string>(SUCCESS_MESSAGE, context.getHandler()) ??
      'Request Successful';

    const handler = (d: T): SuccessResponse<T> => ({
      success: true,
      message: message,
      data: d,
      timestamp: new Date(),
    });

    return next.handle().pipe(map(handler));
  }
}
