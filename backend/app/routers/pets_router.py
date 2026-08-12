from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas, auth
from app.database import get_db

router = APIRouter(
    prefix="/api/pets",
    tags=["Pets"],
    dependencies=[Depends(auth.get_current_user)],
)


@router.get("/", response_model=List[schemas.PetComCliente])
def listar_pets(cliente_id: int | None = None, db: Session = Depends(get_db)):
    query = db.query(models.Pet)
    if cliente_id:
        query = query.filter(models.Pet.cliente_id == cliente_id)
    return query.order_by(models.Pet.nome).all()


@router.get("/{pet_id}", response_model=schemas.PetComCliente)
def obter_pet(pet_id: int, db: Session = Depends(get_db)):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet não encontrado")
    return pet


@router.post("/", response_model=schemas.PetOut, status_code=201)
def criar_pet(pet: schemas.PetCreate, db: Session = Depends(get_db)):
    cliente = db.query(models.Cliente).filter(models.Cliente.id == pet.cliente_id).first()
    if not cliente:
        raise HTTPException(status_code=404, detail="Cliente não encontrado")

    novo_pet = models.Pet(**pet.model_dump())
    db.add(novo_pet)
    db.commit()
    db.refresh(novo_pet)
    return novo_pet


@router.put("/{pet_id}", response_model=schemas.PetOut)
def atualizar_pet(pet_id: int, dados: schemas.PetUpdate, db: Session = Depends(get_db)):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet não encontrado")

    for campo, valor in dados.model_dump(exclude_unset=True).items():
        setattr(pet, campo, valor)

    db.commit()
    db.refresh(pet)
    return pet


@router.delete("/{pet_id}", status_code=204)
def deletar_pet(pet_id: int, db: Session = Depends(get_db)):
    pet = db.query(models.Pet).filter(models.Pet.id == pet_id).first()
    if not pet:
        raise HTTPException(status_code=404, detail="Pet não encontrado")
    db.delete(pet)
    db.commit()
    return None
