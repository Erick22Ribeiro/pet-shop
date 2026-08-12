from datetime import datetime, date, time
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from app import models, schemas, auth
from app.database import get_db

router = APIRouter(
    prefix="/api/agendamentos",
    tags=["Agendamentos"],
    dependencies=[Depends(auth.get_current_user)],
)


@router.get("/", response_model=List[schemas.AgendamentoDetalhado])
def listar_agendamentos(
    status: Optional[models.StatusAgendamento] = None,
    data: Optional[date] = None,
    db: Session = Depends(get_db),
):
    query = db.query(models.Agendamento).options(
        joinedload(models.Agendamento.cliente),
        joinedload(models.Agendamento.pet),
        joinedload(models.Agendamento.servico),
    )

    if status:
        query = query.filter(models.Agendamento.status == status)

    if data:
        inicio = datetime.combine(data, time.min)
        fim = datetime.combine(data, time.max)
        query = query.filter(
            models.Agendamento.data_hora >= inicio,
            models.Agendamento.data_hora <= fim,
        )

    return query.order_by(models.Agendamento.data_hora).all()


@router.get("/{agendamento_id}", response_model=schemas.AgendamentoDetalhado)
def obter_agendamento(agendamento_id: int, db: Session = Depends(get_db)):
    agendamento = (
        db.query(models.Agendamento)
        .options(
            joinedload(models.Agendamento.cliente),
            joinedload(models.Agendamento.pet),
            joinedload(models.Agendamento.servico),
        )
        .filter(models.Agendamento.id == agendamento_id)
        .first()
    )
    if not agendamento:
        raise HTTPException(status_code=404, detail="Agendamento não encontrado")
    return agendamento


@router.post("/", response_model=schemas.AgendamentoOut, status_code=201)
def criar_agendamento(
    agendamento: schemas.AgendamentoCreate, db: Session = Depends(get_db)
):
    cliente = (
        db.query(models.Cliente)
        .filter(models.Cliente.id == agendamento.cliente_id)
        .first()
    )
    if not cliente:
        raise HTTPException(status_code=404, detail="Cliente não encontrado")

    servico = (
        db.query(models.Servico)
        .filter(models.Servico.id == agendamento.servico_id)
        .first()
    )
    if not servico:
        raise HTTPException(status_code=404, detail="Serviço não encontrado")

    novo_agendamento = models.Agendamento(
        **agendamento.model_dump(), status=models.StatusAgendamento.CONFIRMADO
    )
    db.add(novo_agendamento)
    db.commit()
    db.refresh(novo_agendamento)
    return novo_agendamento


@router.put("/{agendamento_id}", response_model=schemas.AgendamentoOut)
def atualizar_agendamento(
    agendamento_id: int,
    dados: schemas.AgendamentoUpdate,
    db: Session = Depends(get_db),
):
    agendamento = (
        db.query(models.Agendamento)
        .filter(models.Agendamento.id == agendamento_id)
        .first()
    )
    if not agendamento:
        raise HTTPException(status_code=404, detail="Agendamento não encontrado")

    for campo, valor in dados.model_dump(exclude_unset=True).items():
        setattr(agendamento, campo, valor)

    db.commit()
    db.refresh(agendamento)
    return agendamento


@router.delete("/{agendamento_id}", status_code=204)
def deletar_agendamento(agendamento_id: int, db: Session = Depends(get_db)):
    agendamento = (
        db.query(models.Agendamento)
        .filter(models.Agendamento.id == agendamento_id)
        .first()
    )
    if not agendamento:
        raise HTTPException(status_code=404, detail="Agendamento não encontrado")
    db.delete(agendamento)
    db.commit()
    return None
