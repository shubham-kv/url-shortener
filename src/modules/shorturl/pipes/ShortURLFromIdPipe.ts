import { Repository } from 'typeorm';

import { InjectRepository } from '@nestjs/typeorm';
import { EntityFromIdPipe } from '@shared/pipes';

import { ShortURL } from '../entities';

export class ShortURLFromIdPipe extends EntityFromIdPipe<ShortURL> {
  constructor(
    @InjectRepository(ShortURL)
    readonly shortURLRepo: Repository<ShortURL>,
  ) {
    super(shortURLRepo, ShortURL.name);
  }
}
