import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { CreateShortURLDto, UpdateShortURLDto } from './dto';
import { ShortURLService } from './ShortURLService';

@Controller('shorturls')
export class ShortURLController {
  constructor(private readonly shorturlService: ShortURLService) {}

  @Post()
  create(@Body() createShorturlDto: CreateShortURLDto) {
    return this.shorturlService.create(createShorturlDto);
  }

  @Get()
  findAll() {
    return this.shorturlService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.shorturlService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateShorturlDto: UpdateShortURLDto,
  ) {
    return this.shorturlService.update(+id, updateShorturlDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.shorturlService.remove(+id);
  }
}
