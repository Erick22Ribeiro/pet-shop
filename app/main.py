from fastapi import FastAPI
from .api.clients import router as clients_router
from .api.animals import router as animals_router
from .core.db import create_db_and_tables

app = FastAPI(title="Petshop API", version="0.1.0")

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.get("/")
def read_root():
    return {"message": "Bem-vindo à API do Petshop!"}

app.include_router(clients_router)
app.include_router(animals_router)
