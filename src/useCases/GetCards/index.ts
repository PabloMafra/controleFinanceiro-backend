import { CardRepository } from '../../repositories/CardRepository';
import { GetCardsUseCase } from './GetCardsUseCase';

const cardsRepository = new CardRepository();
const getCardsUseCase = new GetCardsUseCase(cardsRepository);

export { getCardsUseCase };
