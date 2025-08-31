import { TransactionRepository } from '../../repositories/TransactionRepository';
import { Transaction } from '../../types/Transaction';

export class RegisterTransactionUseCase {
  constructor(private readonly repository: TransactionRepository) {}

  async execute(transaction: Transaction) {
    return await this.repository.create(transaction);
  }
}
