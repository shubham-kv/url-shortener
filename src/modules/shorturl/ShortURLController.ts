import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';

import { ShortURLService } from './ShortURLService';

import { ZodValidationPipe } from '@shared/pipes';
import { SuccessMessage } from '@shared/decorators';

import { type CreateShortURLDto, CreateShortURLSchema } from './dto';
import { ShortURL } from './entities';

@Controller('shorturls')
export class ShortURLController {
  constructor(private readonly shorturlService: ShortURLService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @SuccessMessage('URL shortened successfully!')
  create(
    @Body(new ZodValidationPipe(CreateShortURLSchema))
    createShorturlDto: CreateShortURLDto,
  ): Promise<ShortURL> {
    return this.shorturlService.create(createShorturlDto);
  }
}
