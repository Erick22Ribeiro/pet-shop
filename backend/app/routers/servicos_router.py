from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas, auth
from app.database import get_db

router = APIRouter(
    prefix="/api/servicos",
    tags=["Serviços"],
    dependencies=[Depends(auth.get_current_user)],
)


@router.get("/", response_model=List[schemas.ServicoOut])
def listar_servicos(db: Session = Depends(get_db)):
    return db.query(models.Servico).order_by(models.Servico.nome).all()


@router.get("/{servico_id}", response_model=schemas.ServicoOut)
def obter_servico(servico_id: int, db: Session = Depends(get_db)):
    servico = db.query(models.Servico).filter(models.Servico.id == servico_id).first()
    if not servico:
        raise HTTPException(status_code=404, detail="Serviço não encontrado")
    return servico


@router.post("/", response_model=schemas.ServicoOut, status_code=201)
def criar_servico(servico: schemas.ServicoCreate, db: Session = Depends(get_db)):
    novo_servico = models.Servico(**servico.model_dump())
    db.add(novo_servico)
    db.commit()
    db.refresh(novo_servico)
    return novo_servico


@router.put("/{servico_id}", response_model=schemas.ServicoOut)
def atualizar_servico(
    servico_id: int, dados: schemas.ServicoUpdate, db: Session = Depends(get_db)
):
    servico = db.query(models.Servico).filter(models.Servico.id == servico_id).first()
    if not servico:
        raise HTTPException(status_code=404, detail="Serviço não encontrado")

    for campo, valor in dados.model_dump(exclude_unset=True).items():
        setattr(servico, campo, valor)

    db.commit()
    db.refresh(servico)
    return servico


@router.delete("/{servico_id}", status_code=204)
def deletar_servico(servico_id: int, db: Session = Depends(get_db)):
    servico = db.query(models.Servico).filter(models.Servico.id == servico_id).first()
    if not servico:
        raise HTTPException(status_code=404, detail="Serviço não encontrado")
    db.delete(servico)
    db.commit()
    return None
