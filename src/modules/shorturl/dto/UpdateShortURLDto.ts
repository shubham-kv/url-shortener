import { PartialType } from '@nestjs/mapped-types';
import { CreateShortURLDto } from './CreateShortURLDto';

export class UpdateShortURLDto extends PartialType(CreateShortURLDto) {}
