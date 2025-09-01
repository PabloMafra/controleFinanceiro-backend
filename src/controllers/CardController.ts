import { Request, Response } from 'express';
import { getCardsUseCase } from '../useCases/GetCards';
import { registerCardUseCase } from '../useCases/registerCard';

export class CardController {
  static async getAll(req: Request, res: Response) {
    try {
      const cards = await getCardsUseCase.execute();
      res.status(200).json(cards);
    } catch (err: any) {
      res.status(500).json({ message: 'Erro ao buscar transações', error: err.message });
    }
  }

  static async create(req: Request, res: Response) {
    try {
      const { body } = req;
      // console.log(body)
      const userId = res.locals.user?.id;

      if (!userId) {
        return res.status(401).json({ message: 'Usuário não autenticado' });
      }
      // console.log(userId, 'userId**')
      const cardData = {
        ...body,
        user_id: userId,
      };

      await registerCardUseCase.execute(cardData);
      res.status(201).send();
    } catch (err: any) {
      res.status(500).json({
        message: 'Erro ao cadastrar cartão',
        error: err.message,
      });
    }
  }
}
