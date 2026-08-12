from datetime import datetime, time

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app import models, schemas, auth
from app.database import get_db

router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"],
    dependencies=[Depends(auth.get_current_user)],
)


@router.get("/stats", response_model=schemas.DashboardStats)
def obter_estatisticas(db: Session = Depends(get_db)):
    hoje = datetime.utcnow().date()
    inicio = datetime.combine(hoje, time.min)
    fim = datetime.combine(hoje, time.max)

    total_clientes = db.query(models.Cliente).count()
    total_pets = db.query(models.Pet).count()
    total_servicos = db.query(models.Servico).count()

    agendamentos_hoje = (
        db.query(models.Agendamento)
        .filter(
            models.Agendamento.data_hora >= inicio,
            models.Agendamento.data_hora <= fim,
        )
        .count()
    )

    solicitacoes_pendentes = (
        db.query(models.Agendamento)
        .filter(models.Agendamento.status == models.StatusAgendamento.PENDENTE)
        .count()
    )

    return schemas.DashboardStats(
        total_clientes=total_clientes,
        total_pets=total_pets,
        agendamentos_hoje=agendamentos_hoje,
        solicitacoes_pendentes=solicitacoes_pendentes,
        total_servicos=total_servicos,
    )
