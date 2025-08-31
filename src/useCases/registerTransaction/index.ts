import { TransactionRepository } from '../../repositories/TransactionRepository';
import { RegisterTransactionUseCase } from './RegisterTransactionUseCase';

const transactionRepository = new TransactionRepository();
const registerTransactionUseCase = new RegisterTransactionUseCase(transactionRepository);

export { registerTransactionUseCase };
