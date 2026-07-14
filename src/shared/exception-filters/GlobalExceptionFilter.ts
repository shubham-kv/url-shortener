import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

import type { Response } from 'express';
import type { ErrorResponse } from '@shared/types/response';
import type { ErrorBody } from '@shared/types/error';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger: Logger = new Logger(GlobalExceptionFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  private buildHttpExceptionResponse(
    exception: HttpException,
  ): ErrorResponse<unknown> {
    let error = exception.message;
    let message = exception.message;
    let extra = {};
    const response = exception.getResponse();

    if (typeof response === 'string') {
      message = response;
    } else if (typeof response === 'object') {
      const {
        error: _error,
        message: _message,
        statusCode: _,
        ...rest
      } = response as ErrorBody;

      error = _error ?? error;
      message = _message ?? message;
      extra = rest;
    }

    const responseBody: ErrorResponse<ErrorBody> = {
      success: false,
      error,
      message,
      ...extra,
      timestamp: new Date(),
    };
    return responseBody;
  }

  catch(exception: unknown, host: ArgumentsHost) {
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let responseBody: ErrorResponse<unknown> = {
      success: false,
      error: 'Internal Server Error',
      message: 'Something went wrong',
      timestamp: new Date(),
    };

    if (
      exception instanceof HttpException &&
      !(exception instanceof InternalServerErrorException)
    ) {
      statusCode = exception.getStatus();
      responseBody = this.buildHttpExceptionResponse(exception);
    }

    if (statusCode === HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(exception);
    }

    const ctx = host.switchToHttp();
    const res: Response = ctx.getResponse();
    this.httpAdapterHost.httpAdapter.reply(res, responseBody, statusCode);
  }
}
