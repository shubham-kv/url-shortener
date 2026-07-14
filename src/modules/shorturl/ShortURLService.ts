import { Injectable } from '@nestjs/common';
import { CreateShortURLDto, UpdateShortURLDto } from './dto';

@Injectable()
export class ShortURLService {
  create(createShorturlDto: CreateShortURLDto) {
    return 'This action adds a new shorturl';
  }

  findAll() {
    return `This action returns all shorturl`;
  }

  findOne(id: number) {
    return `This action returns a #${id} shorturl`;
  }

  update(id: number, updateShorturlDto: UpdateShortURLDto) {
    return `This action updates a #${id} shorturl`;
  }

  remove(id: number) {
    return `This action removes a #${id} shorturl`;
  }
}
