import { createHash } from 'crypto';
import { Repository } from 'typeorm';

import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateShortURLDto } from './dto';
import { ShortURL } from './entities';
import base62 from 'base62';

@Injectable()
export class ShortURLService {
  private readonly logger = new Logger(ShortURLService.name);

  constructor(
    @InjectRepository(ShortURL)
    private readonly shortURLRepo: Repository<ShortURL>,
  ) {}

  shorten(text: string) {
    const hash = createHash('sha1').update(text).digest('hex');
    const number = Number('0x' + hash);
    return base62.encode(number);
  }

  async create(createShorturlDto: CreateShortURLDto): Promise<ShortURL> {
    const { originalUrl } = createShorturlDto;

    const shortURL = new ShortURL();
    shortURL.originalUrl = originalUrl;
    shortURL.shortCode = this.shorten(originalUrl);
    await this.shortURLRepo.save(shortURL);

    this.logger.log(shortURL);

    return shortURL;
  }

  findAll(): Promise<ShortURL[]> {
    return this.shortURLRepo.find();
  }
}
