import { Injectable } from '@nestjs/common';

@Injectable()
export class ClientesService {
  private clientes = [
    { id: 1, nome: 'João', email: 'joao@email.com' },
    { id: 2, nome: 'Maria', email: 'maria@email.com' },
  ];

  listarTodos() {
    return this.clientes;
  }

  buscarPorId(id: string) {
    return this.clientes.find(c => c.id === +id);
  }

  criar(cliente: any) {
    const novo = { id: Date.now(), ...cliente };
    this.clientes.push(novo);
    return novo;
  }

  atualizar(id: string, cliente: any) {
    const index = this.clientes.findIndex(c => c.id === +id);
    if (index >= 0) {
      this.clientes[index] = { ...this.clientes[index], ...cliente };
      return this.clientes[index];
    }
    return null;
  }

  remover(id: string) {
    this.clientes = this.clientes.filter(c => c.id !== +id);
    return { mensagem: 'Cliente removido com sucesso!' };
  }
}
