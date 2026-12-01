export type FormaPagamento = 'pix' | 'cartao' | 'boleto' | 'dinheiro' | '';

export interface Evento {
  id: number;
  titulo: string;
  data: string; // formato do <input type="date">: 2026-11-20
  local: string;
  vagas: number;
  descricao: string;
}

export interface Participante {
  id: number;
  eventoId: number;
  descricao: string; // nome de quem vai (nome do campo conforme a tarefa de 03/11)
  email: string;
  telefone: string;
  formaPagamento: FormaPagamento;
}
