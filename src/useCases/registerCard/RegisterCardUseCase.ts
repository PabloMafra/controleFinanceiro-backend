import { CardRepository } from '../../repositories/CardRepository';
import { Card } from '../../types/Card';

export class RegisterCardUseCase {
  constructor(private readonly repository: CardRepository) {}

  async execute(card: Card) {
    return await this.repository.create(card);
  }
}
