import { TransactionRepository } from '../../repositories/TransactionRepository';

export class GetTransactionsUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute() {
    const teste = await this.repository.getAll();
    // console.log(JSON.stringify(teste, null, 2))
    return teste;
  }
}
