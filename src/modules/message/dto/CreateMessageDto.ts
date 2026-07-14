import { PickType } from '@nestjs/mapped-types';
import { Message } from '../entities';

export class CreateMessageDto extends PickType(Message, ['message']) {}
