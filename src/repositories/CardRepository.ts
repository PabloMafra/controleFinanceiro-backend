import { supabase } from "../services/supabaseClient";
import { Card } from "../types/Card";

export class CardRepository {
  async getAll() {
    const { data, error } = await supabase.from("cartao").select("*");
    if (error) throw new Error(error.message);
    return data;
  }

  async create(card: Card) {
    const payload = {
      banco: card.banco,
      ultimos_numeros: Number(card.ultimosNumeros),
      bandeira: card.bandeira,
      cor: card.cor,
      user_id: card.user_id,
    };
    // console.log(payload)
    const { error } = await supabase.from("cartao").insert(payload);
    if (error) throw new Error(error.message);
  }
}
