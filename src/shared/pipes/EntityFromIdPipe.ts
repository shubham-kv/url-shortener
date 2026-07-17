import { FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';

import {
  ArgumentMetadata,
  NotFoundException,
  PipeTransform,
} from '@nestjs/common';

import { type ErrorBody } from '@shared/types/error';

export class EntityFromIdPipe<T extends ObjectLiteral> implements PipeTransform<
  string,
  Promise<T>
> {
  constructor(
    private readonly repository: Repository<T>,
    private readonly entityName: string,
  ) {}

  async transform(value: string, _: ArgumentMetadata): Promise<T> {
    const where = { id: value } as unknown as FindOptionsWhere<T>;
    const entity = await this.repository.findOneBy(where);

    if (!entity) {
      const errorBody: ErrorBody = {
        error: 'Not Found',
        message: `${this.entityName} not found`,
      };

      throw new NotFoundException(errorBody);
    }

    return entity;
  }
}
