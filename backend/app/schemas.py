from datetime import datetime
from typing import Optional, List

from pydantic import BaseModel, EmailStr, ConfigDict

from app.models import StatusAgendamento


# ---------- Auth / User ----------
class UserBase(BaseModel):
    nome: str
    email: EmailStr


class UserCreate(UserBase):
    password: str


class UserOut(UserBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    is_active: int
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


# ---------- Cliente ----------
class ClienteBase(BaseModel):
    nome: str
    telefone: str
    email: Optional[EmailStr] = None
    endereco: Optional[str] = None


class ClienteCreate(ClienteBase):
    pass


class ClienteUpdate(BaseModel):
    nome: Optional[str] = None
    telefone: Optional[str] = None
    email: Optional[EmailStr] = None
    endereco: Optional[str] = None


class ClienteOut(ClienteBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


class ClienteComPets(ClienteOut):
    pets: List["PetOut"] = []


# ---------- Pet ----------
class PetBase(BaseModel):
    nome: str
    especie: str
    raca: Optional[str] = None
    idade: Optional[int] = None
    observacoes: Optional[str] = None
    cliente_id: int


class PetCreate(PetBase):
    pass


class PetUpdate(BaseModel):
    nome: Optional[str] = None
    especie: Optional[str] = None
    raca: Optional[str] = None
    idade: Optional[int] = None
    observacoes: Optional[str] = None
    cliente_id: Optional[int] = None


class PetOut(PetBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


class PetComCliente(PetOut):
    cliente: Optional[ClienteOut] = None


ClienteComPets.model_rebuild()


# ---------- Servico ----------
class ServicoBase(BaseModel):
    nome: str
    descricao: Optional[str] = None
    duracao_minutos: int = 30
    preco: float = 0.0
    ativo: int = 1


class ServicoCreate(ServicoBase):
    pass


class ServicoUpdate(BaseModel):
    nome: Optional[str] = None
    descricao: Optional[str] = None
    duracao_minutos: Optional[int] = None
    preco: Optional[float] = None
    ativo: Optional[int] = None


class ServicoOut(ServicoBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    created_at: datetime


# ---------- Agendamento ----------
class AgendamentoBase(BaseModel):
    cliente_id: int
    pet_id: Optional[int] = None
    servico_id: int
    data_hora: datetime
    observacoes: Optional[str] = None


class AgendamentoCreate(AgendamentoBase):
    pass


class AgendamentoUpdate(BaseModel):
    cliente_id: Optional[int] = None
    pet_id: Optional[int] = None
    servico_id: Optional[int] = None
    data_hora: Optional[datetime] = None
    observacoes: Optional[str] = None
    status: Optional[StatusAgendamento] = None


class AgendamentoOut(AgendamentoBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    status: StatusAgendamento
    origem_publica: int
    created_at: datetime


class AgendamentoDetalhado(AgendamentoOut):
    cliente: Optional[ClienteOut] = None
    pet: Optional[PetOut] = None
    servico: Optional[ServicoOut] = None


# ---------- Solicitação Pública ----------
class SolicitacaoPublica(BaseModel):
    nome_cliente: str
    telefone: str
    email: Optional[EmailStr] = None
    nome_pet: Optional[str] = None
    especie_pet: Optional[str] = None
    servico_id: int
    data_hora: datetime
    observacoes: Optional[str] = None


# ---------- Dashboard ----------
class DashboardStats(BaseModel):
    total_clientes: int
    total_pets: int
    agendamentos_hoje: int
    solicitacoes_pendentes: int
    total_servicos: int
