import { Repository } from 'typeorm';

import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { CreateShortURLDto } from './dto';
import { ShortURL } from './entities';

import { TokenService } from '@modules/token';

@Injectable()
export class ShortURLService {
  private readonly logger = new Logger(ShortURLService.name);

  constructor(
    @InjectRepository(ShortURL)
    private readonly shortURLRepo: Repository<ShortURL>,
    private readonly tokenService: TokenService,
  ) {}

  async create(createShorturlDto: CreateShortURLDto): Promise<ShortURL> {
    const { originalUrl } = createShorturlDto;

    const shortURL = new ShortURL();
    shortURL.originalUrl = originalUrl;
    shortURL.shortCode = this.tokenService.generateBase64Token(6);
    await this.shortURLRepo.save(shortURL);

    this.logger.log(shortURL);

    return shortURL;
  }

  findAll(): Promise<ShortURL[]> {
    return this.shortURLRepo.find();
  }
}
