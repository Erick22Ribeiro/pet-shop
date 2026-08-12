from typing import List, Optional, TYPE_CHECKING
from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from .animal import Animal

class ClientBase(SQLModel):
    name: str = Field(index=True)
    phone: str
    address: str

class Client(ClientBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    
    animals: List["Animal"] = Relationship(back_populates="client")

class ClientCreate(ClientBase):
    pass

class ClientPublic(ClientBase):
    id: int

class ClientUpdate(SQLModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
