import { DeleteResult } from 'typeorm';

import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Get,
  Param,
  ParseUUIDPipe,
  Delete,
} from '@nestjs/common';

import { ShortURLService } from './ShortURLService';

import { ZodValidationPipe } from '@shared/pipes';
import { ShortURLFromIdPipe } from './pipes';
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

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<ShortURL[]> {
    return this.shorturlService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', new ParseUUIDPipe({ version: '4' }), ShortURLFromIdPipe)
    shortURL: ShortURL,
  ): ShortURL {
    return shortURL;
  }

  @Delete(':id')
  delete(
    @Param('id', new ParseUUIDPipe({ version: '4' }), ShortURLFromIdPipe)
    shortURL: ShortURL,
  ): Promise<Pick<DeleteResult, 'affected'>> {
    return this.shorturlService.delete({ id: shortURL.id });
  }
}
