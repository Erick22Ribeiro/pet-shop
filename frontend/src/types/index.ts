export type StatusAgendamento = "pendente" | "confirmado" | "concluido" | "cancelado";

export interface User {
  id: number;
  nome: string;
  email: string;
  is_active: number;
  created_at: string;
}

export interface Cliente {
  id: number;
  nome: string;
  telefone: string;
  email?: string | null;
  endereco?: string | null;
  created_at: string;
}

export interface Pet {
  id: number;
  nome: string;
  especie: string;
  raca?: string | null;
  idade?: number | null;
  observacoes?: string | null;
  cliente_id: number;
  cliente?: Cliente | null;
  created_at: string;
}

export interface Servico {
  id: number;
  nome: string;
  descricao?: string | null;
  duracao_minutos: number;
  preco: number;
  ativo: number;
  created_at: string;
}

export interface Agendamento {
  id: number;
  cliente_id: number;
  pet_id?: number | null;
  servico_id: number;
  data_hora: string;
  observacoes?: string | null;
  status: StatusAgendamento;
  origem_publica: number;
  created_at: string;
  cliente?: Cliente | null;
  pet?: Pet | null;
  servico?: Servico | null;
}

export interface DashboardStats {
  total_clientes: number;
  total_pets: number;
  agendamentos_hoje: number;
  solicitacoes_pendentes: number;
  total_servicos: number;
}
