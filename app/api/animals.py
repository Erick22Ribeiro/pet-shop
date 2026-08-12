from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from ..core.db import get_session
from ..models.animal import Animal, AnimalCreate, AnimalPublic, AnimalUpdate
from ..models.client import Client

router = APIRouter(prefix="/animals", tags=["animals"])

@router.post("/", response_model=AnimalPublic)
def create_animal(animal: AnimalCreate, session: Session = Depends(get_session)):
    # Verify client exists
    client = session.get(Client, animal.client_id)
    if not client:
        raise HTTPException(status_code=404, detail="Client not found")
    
    db_animal = Animal.model_validate(animal)
    session.add(db_animal)
    session.commit()
    session.refresh(db_animal)
    return db_animal

@router.get("/", response_model=List[AnimalPublic])
def read_animals(session: Session = Depends(get_session)):
    animals = session.exec(select(Animal)).all()
    return animals

@router.get("/{animal_id}", response_model=AnimalPublic)
def read_animal(animal_id: int, session: Session = Depends(get_session)):
    animal = session.get(Animal, animal_id)
    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")
    return animal

@router.put("/{animal_id}", response_model=AnimalPublic)
def update_animal(animal_id: int, animal: AnimalUpdate, session: Session = Depends(get_session)):
    db_animal = session.get(Animal, animal_id)
    if not db_animal:
        raise HTTPException(status_code=404, detail="Animal not found")
    
    animal_data = animal.model_dump(exclude_unset=True)
    for key, value in animal_data.items():
        setattr(db_animal, key, value)
    
    session.add(db_animal)
    session.commit()
    session.refresh(db_animal)
    return db_animal

@router.delete("/{animal_id}")
def delete_animal(animal_id: int, session: Session = Depends(get_session)):
    animal = session.get(Animal, animal_id)
    if not animal:
        raise HTTPException(status_code=404, detail="Animal not found")
    session.delete(animal)
    session.commit()
    return {"ok": True}
