import { Request, Response } from 'express';
import { supabase } from '../services/supabaseClient';

export class AuthController {
  static async login(req: Request, res: Response): Promise<any> {
    const { email, password } = req.body;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error || !data.session) {
        return res.status(401).json({ message: error?.message || 'Credenciais inválidas' });
      }

      const { access_token } = data.session;
      const { user } = data;

      return res.status(200).json({
        token: access_token,
        user,
      });
    } catch (err: any) {
      return res.status(500).json({
        message: 'Erro no login',
        error: err.message,
      });
    }
  }


  static async signUp(req: Request, res: Response): Promise<any> {
    const { email, password } = req.body;

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        return res.status(400).json({ message: error.message });
      }

      return res.status(201).json({
        message: 'Usuário criado com sucesso. Verifique seu email para confirmação.',
        user: data.user,
      });
    } catch (err: any) {
      return res.status(500).json({ message: 'Erro ao cadastrar usuário', error: err.message });
    }
  }
}
