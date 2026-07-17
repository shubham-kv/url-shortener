import { DeleteResult, FindOptionsWhere, Repository } from 'typeorm';

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { TokenService } from '@modules/token';

import { CreateShortURLDto } from './dto';
import { ShortURL } from './entities';

@Injectable()
export class ShortURLService {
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

    return shortURL;
  }

  findAll(): Promise<ShortURL[]> {
    return this.shortURLRepo.find();
  }

  async delete(
    where: FindOptionsWhere<ShortURL>,
  ): Promise<Pick<DeleteResult, 'affected'>> {
    const { affected } = await this.shortURLRepo.delete(where);

    return {
      affected,
    };
  }
}
