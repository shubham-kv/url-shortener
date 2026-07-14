import { ZodObject } from 'zod';

import {
  ArgumentMetadata,
  BadRequestException,
  PipeTransform,
} from '@nestjs/common';

import type { ErrorBody } from '@shared/types/error';

export class ZodValidationPipe<T, R> implements PipeTransform<T, R> {
  constructor(private readonly schema: ZodObject) {}

  transform(value: T, _metadata: ArgumentMetadata): R {
    const result = this.schema.safeParse(value);

    if (result.success) {
      return result.data as R;
    }

    const issue = result.error.issues[0];
    const errorBody: ErrorBody = {
      error: 'Bad Request',
      message: issue.message,
      ...(issue.path.length ? { path: issue.path } : {}),
    };

    throw new BadRequestException(errorBody);
  }
}
