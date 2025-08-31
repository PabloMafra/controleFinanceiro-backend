import { Request, Response } from 'express';
import { getTransactionsUseCase } from '../useCases/GetTransactions';
import { registerTransactionUseCase } from '../useCases/registerTransaction';

export class TransactionController {
  static async getAll(req: Request, res: Response) {
    try {
      const transactions = await getTransactionsUseCase.execute();
      res.status(200).json(transactions);
    } catch (err: any) {
      res.status(500).json({ message: 'Erro ao buscar transações', error: err.message });
    }
  }

  static async register(req: Request, res: Response) {
    try {
        const transactionData = req.body;
        const newTransaction = await registerTransactionUseCase.execute(transactionData);
        res.status(201).json(newTransaction);
    } catch (err: any) {
        res.status(500).json({message: 'Erro ao cadastrar transação', error: err.message})
    }
  }
}
