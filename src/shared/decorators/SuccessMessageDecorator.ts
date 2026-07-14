import { SetMetadata } from '@nestjs/common';

export const SUCCESS_MESSAGE = Symbol('SUCCESS_MESSAGE');

export const SuccessMessage = (message: string) =>
  SetMetadata(SUCCESS_MESSAGE, message);
