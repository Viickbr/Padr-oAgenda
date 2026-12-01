import { Evento, Participante } from './evento.model';

// Arrays fixos: o critério desta tarefa é o pipe, não a integração com o backend.
export const EVENTOS: Evento[] = [
  { id: 1, titulo: 'Semana de Tecnologia', data: '2026-11-20', local: 'Auditório', vagas: 1200,
    descricao: 'Semana de Tecnologia da Unijorge com palestras e oficinas' },
  { id: 2, titulo: 'Hackathon Unijorge', data: '2026-11-24', local: 'Laboratório 3', vagas: 80,
    descricao: 'Maratona de programação de 24 horas' },
  { id: 3, titulo: 'Feira de Carreiras', data: '2026-11-25', local: 'Pátio central', vagas: 3500,
    descricao: 'Empresas da região recebendo currículos' },
  { id: 4, titulo: 'Formatura ADS', data: '2026-12-15', local: 'Teatro', vagas: 450,
    descricao: 'Cerimônia de colação de grau' }
];

export const PARTICIPANTES: Participante[] = [
  { id: 1, eventoId: 1, descricao: 'Pica-Pau', email: 'picapau@gmail.com', telefone: '71988887777', formaPagamento: 'pix' },
  { id: 2, eventoId: 1, descricao: '  zeca   urubu de souza ', email: 'zeca@unijorge.edu.br', telefone: '7133334444', formaPagamento: 'cartao' },
  { id: 3, eventoId: 1, descricao: 'Clementina da Silva Santos', email: 'clementina@hotmail.com', telefone: '(71) 98888-7777', formaPagamento: 'boleto' },
  { id: 4, eventoId: 1, descricao: 'Pé de Pano', email: 'pedepano@gmail.com', telefone: '123', formaPagamento: 'dinheiro' },
  { id: 5, eventoId: 1, descricao: 'Hans Chucrutes', email: 'hans@gmail.com', telefone: '', formaPagamento: '' },
  { id: 6, eventoId: 2, descricao: 'Leôncio da Silva', email: 'leoncio@gmail.com', telefone: '71977776666', formaPagamento: 'pix' },
  { id: 7, eventoId: 2, descricao: 'Ana', email: 'ana@gmail.com', telefone: '7132221111', formaPagamento: 'pix' }
];
