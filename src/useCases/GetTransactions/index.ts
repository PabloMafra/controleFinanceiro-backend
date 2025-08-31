import { TransactionRepository } from '../../repositories/TransactionRepository';
import { GetTransactionsUseCase } from './GetTransactionsUseCase';

const transactionRepository = new TransactionRepository();
const getTransactionsUseCase = new GetTransactionsUseCase(transactionRepository);

export { getTransactionsUseCase };
