import { CardRepository } from '../../repositories/CardRepository';
import { RegisterCardUseCase } from './RegisterCardUseCase';

const cardRepository = new CardRepository();
const registerCardUseCase = new RegisterCardUseCase(cardRepository);

export { registerCardUseCase };
