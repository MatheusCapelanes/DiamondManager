import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CooperadosService } from './cooperados.service';
import { CreateCooperadoDto } from './dto/create-cooperado.dto';

@Controller('cooperados')
export class CooperadosController {
  constructor(private service: CooperadosService) {}

  @Post()
  create(@Body() dto: CreateCooperadoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }
}
