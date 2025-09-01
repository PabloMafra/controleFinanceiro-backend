import { Router } from 'express';
import { TransactionController } from '../controllers/TransactionController';
import { AuthController } from '../controllers/AuthController';
import { CardController } from '../controllers/CardController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { supabase } from '../services/supabaseClient';

const router = Router();
const VERIFY_TOKEN = 'testeControleFinanceiroWhatsapp';

router.get('/transactions', authMiddleware, TransactionController.getAll);
router.post('/transactions', authMiddleware, TransactionController.register);
router.post('/login', AuthController.login);
router.post('/signup', AuthController.signUp);
router.get('/card', authMiddleware, CardController.getAll);
router.post('/card', authMiddleware, CardController.create);
router.get('/webhook/whatsapp', (req, res) => {
    const tokenRecebido = req.query['hub.verify_token'];
    if (tokenRecebido === VERIFY_TOKEN) {
        return res.status(200).send(req.query['hub.challenge']);
    } 
    res.sendStatus(403);
});
router.post('/webhook/whatsapp', async (req, res) => {
  try {
    const entry = req.body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (!messages || messages.length === 0) {
      return res.sendStatus(200); // Nada para processar
    }

    const message = messages[0];
    const from = message.from; // Número do usuário
    const text = message.text?.body;

    // console.log(`Mensagem recebida de ${from}: ${text}`);

    if (!text) {
      return res.sendStatus(200);
    }
  
    // Buscar usuário no Supabase pelo número (assumindo que você tenha uma tabela 'users' com coluna 'phone')
    const { data: users, error: userError } = await supabase
      .from('usuarios_whatsapp')
      .select('user_uuid')
      .eq('numero_telefone', from)
      .limit(1)
      .single();

    if (userError || !users) {
      console.error('Usuário não encontrado:', userError);
      return res.status(400).send('Usuário não encontrado');
    }

    // Parsear mensagem
    const dadosMovimentacao = parseMensagem(text);

    if (!dadosMovimentacao.valor || !dadosMovimentacao.tipo_movimentacao) {
      return res.status(400).send('Dados insuficientes na mensagem');
    }

    const { error: insertError } = await supabase
      .from('movimentacao')
      .insert([
        {
          user_id: users.user_uuid,
          valor: dadosMovimentacao.valor,
          tipo: 2,
          descricao: dadosMovimentacao.descricao || '',
          idCategoria: 3,
          dia: new Date().toISOString(),
        },
      ]);

    if (insertError) {
      console.error('Erro ao inserir movimentação:', insertError);
      return res.status(500).send('Erro ao salvar movimentação');
    }

    // Responder OK para o WhatsApp
    res.sendStatus(200);
  } catch (error) {
    console.error('Erro no webhook:', error);
    res.sendStatus(500);
  }
});

function parseMensagem(text: string) {
  const linhas = text.toLowerCase().split('\n').map(l => l.trim());
  const data: any = {};

  // Assume que a primeira linha é o tipo movimentacao (entrada/saida)
  data.tipo_movimentacao = linhas[0];

  for (const linha of linhas.slice(1)) {
    if (linha.startsWith('valor:')) {
      data.valor = parseFloat(linha.replace('valor:', '').trim());
    } else if (linha.startsWith('tipo:')) {
      data.tipo_gasto = linha.replace('tipo:', '').trim();
    } else if (linha.startsWith('descrição:') || linha.startsWith('descricao:')) {
      data.descricao = linha.replace(/descri[cç]ão:/, '').trim();
    }
  }

  return data;
}
export default router;
