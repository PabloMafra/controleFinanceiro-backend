import { TransactionRepository } from '../../repositories/TransactionRepository';

export class GetTransactionsUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute() {
    const teste = await this.repository.getAll();
    return teste;
  }
}
