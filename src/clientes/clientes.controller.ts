import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { ClientesService } from './clientes.service';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  listarTodos() {
    return this.clientesService.listarTodos();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.clientesService.buscarPorId(id);
  }

  @Post()
  criar(@Body() cliente: any) {
    return this.clientesService.criar(cliente);
  }

  @Put(':id')
  atualizar(@Param('id') id: string, @Body() cliente: any) {
    return this.clientesService.atualizar(id, cliente);
  }

  @Delete(':id')
  remover(@Param('id') id: string) {
    return this.clientesService.remover(id);
  }
}
