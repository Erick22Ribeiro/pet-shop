from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.database import get_db

router = APIRouter(prefix="/api/public", tags=["Público"])


@router.get("/servicos", response_model=List[schemas.ServicoOut])
def listar_servicos_publicos(db: Session = Depends(get_db)):
    """Lista os serviços ativos, exibidos no site de divulgação."""
    return (
        db.query(models.Servico)
        .filter(models.Servico.ativo == 1)
        .order_by(models.Servico.nome)
        .all()
    )


@router.post("/agendamentos", response_model=schemas.AgendamentoOut, status_code=201)
def solicitar_agendamento(
    solicitacao: schemas.SolicitacaoPublica, db: Session = Depends(get_db)
):
    """
    Endpoint público usado pelo formulário do site para solicitar um agendamento.
    Cria (ou reaproveita) o cliente pelo telefone, cria o pet se informado,
    e gera um agendamento com status PENDENTE para revisão no painel admin.
    """
    servico = (
        db.query(models.Servico)
        .filter(models.Servico.id == solicitacao.servico_id, models.Servico.ativo == 1)
        .first()
    )
    if not servico:
        raise HTTPException(status_code=404, detail="Serviço não encontrado ou inativo")

    # Reaproveita cliente existente com mesmo telefone, ou cria um novo
    cliente = (
        db.query(models.Cliente)
        .filter(models.Cliente.telefone == solicitacao.telefone)
        .first()
    )
    if not cliente:
        cliente = models.Cliente(
            nome=solicitacao.nome_cliente,
            telefone=solicitacao.telefone,
            email=solicitacao.email,
        )
        db.add(cliente)
        db.commit()
        db.refresh(cliente)

    pet = None
    if solicitacao.nome_pet:
        pet = models.Pet(
            nome=solicitacao.nome_pet,
            especie=solicitacao.especie_pet or "Não informado",
            cliente_id=cliente.id,
        )
        db.add(pet)
        db.commit()
        db.refresh(pet)

    novo_agendamento = models.Agendamento(
        cliente_id=cliente.id,
        pet_id=pet.id if pet else None,
        servico_id=servico.id,
        data_hora=solicitacao.data_hora,
        observacoes=solicitacao.observacoes,
        status=models.StatusAgendamento.PENDENTE,
        origem_publica=1,
    )
    db.add(novo_agendamento)
    db.commit()
    db.refresh(novo_agendamento)
    return novo_agendamento
