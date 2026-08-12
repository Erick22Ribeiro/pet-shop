from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import (
    auth_router,
    clientes_router,
    pets_router,
    servicos_router,
    agendamentos_router,
    public_router,
    dashboard_router,
)

# Cria as tabelas no banco (SQLite) caso não existam
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Petshop API",
    description="API para sistema de petshop: clientes, pets, serviços e agendamentos.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(clientes_router.router)
app.include_router(pets_router.router)
app.include_router(servicos_router.router)
app.include_router(agendamentos_router.router)
app.include_router(public_router.router)
app.include_router(dashboard_router.router)


@app.get("/", tags=["Health"])
def root():
    return {"status": "ok", "message": "Petshop API rodando"}
