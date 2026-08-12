from typing import Optional, TYPE_CHECKING
from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from .client import Client

class AnimalBase(SQLModel):
    name: str = Field(index=True)
    species: str
    breed: Optional[str] = None
    client_id: int = Field(foreign_key="client.id")

class Animal(AnimalBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    
    client: Optional["Client"] = Relationship(back_populates="animals")

class AnimalCreate(AnimalBase):
    pass

class AnimalPublic(AnimalBase):
    id: int

class AnimalUpdate(SQLModel):
    name: Optional[str] = None
    species: Optional[str] = None
    breed: Optional[str] = None
    client_id: Optional[int] = None
