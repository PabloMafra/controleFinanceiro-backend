import { CardRepository } from '../../repositories/CardRepository';

export class GetCardsUseCase {
  constructor(private readonly repository: CardRepository) {}

  async execute() {
    const cards = await this.repository.getAll();

    const cardsFormatted = cards.map(card => ({
      id: card.id,
      banco: card.banco,
      ultimosNumeros: `**** **** **** ${card.ultimos_numeros}`,
      bandeira: card.bandeira,
      cor: card.cor
    }));

    return cardsFormatted;
  }
}
