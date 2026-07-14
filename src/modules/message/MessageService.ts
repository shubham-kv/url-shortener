import { Injectable } from '@nestjs/common';
import { CreateMessageDto, UpdateMessageDto } from './dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './entities';
import { Repository } from 'typeorm';

@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepo: Repository<Message>,
  ) {}

  async create(createMessageDto: CreateMessageDto) {
    const message = new Message();
    message.message = createMessageDto.message;
    await this.messageRepo.insert(createMessageDto);
    return message;
  }

  findAll() {
    return this.messageRepo.find();
  }

  findOne(id: number) {
    return this.messageRepo.findOneBy({ id });
  }

  async update(id: number, updateMessageDto: UpdateMessageDto) {
    await this.messageRepo.update({ id }, updateMessageDto);
    return this.messageRepo.findOneBy({ id });
  }

  async remove(id: number) {
    const entity = await this.messageRepo.findOneByOrFail({ id });
    await this.messageRepo.remove([entity]);
    return entity;
  }
}
