import { supabase } from '../services/supabaseClient';
import { Transaction } from '../types/Transaction';

export class TransactionRepository {
  async getAll() {
    const { data, error } = await supabase.from('movimentacao')
    .select('*')
    .order('dia', { ascending: false });
    if (error) throw new Error(error.message);
    return data;
  }

    async create(transaction: Transaction) {
    const { data, error } = await supabase.from('movimentacao').insert(transaction);
    // console.log(error, 'erro***')
    if (error) throw new Error(error.message);
    return data;
  }
}
