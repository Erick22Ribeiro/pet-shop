"""
Script para popular o banco de dados com dados iniciais de exemplo:
- Usuário admin para login no painel
- Serviços padrão (banho, tosa, etc.)
- Alguns clientes, pets e agendamentos de exemplo

Executar com: python -m app.seed
"""
from datetime import datetime, timedelta

from app.database import Base, engine, SessionLocal
from app import models
from app.auth import get_password_hash


def run_seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # ---- Usuário Admin ----
        admin = db.query(models.User).filter(models.User.email == "admin@petshop.com").first()
        if not admin:
            admin = models.User(
                nome="Administrador",
                email="admin@petshop.com",
                hashed_password=get_password_hash("admin123"),
            )
            db.add(admin)
            db.commit()
            print("Usuário admin criado: admin@petshop.com / admin123")
        else:
            print("Usuário admin já existe.")

        # ---- Serviços ----
        servicos_existentes = db.query(models.Servico).count()
        if servicos_existentes == 0:
            servicos = [
                models.Servico(
                    nome="Banho Completo",
                    descricao="Banho com shampoo neutro, secagem e perfume.",
                    duracao_minutos=60,
                    preco=60.0,
                ),
                models.Servico(
                    nome="Tosa Higiênica",
                    descricao="Tosa das regiões íntimas, patas e rosto.",
                    duracao_minutos=30,
                    preco=40.0,
                ),
                models.Servico(
                    nome="Tosa Completa",
                    descricao="Tosa completa do corpo conforme padrão da raça.",
                    duracao_minutos=90,
                    preco=90.0,
                ),
                models.Servico(
                    nome="Banho e Tosa",
                    descricao="Combo de banho completo + tosa higiênica.",
                    duracao_minutos=120,
                    preco=110.0,
                ),
                models.Servico(
                    nome="Hidratação",
                    descricao="Hidratação profunda do pelo com produtos especiais.",
                    duracao_minutos=45,
                    preco=50.0,
                ),
                models.Servico(
                    nome="Corte de Unhas",
                    descricao="Corte e lixamento de unhas.",
                    duracao_minutos=15,
                    preco=20.0,
                ),
            ]
            db.add_all(servicos)
            db.commit()
            print(f"{len(servicos)} serviços criados.")
        else:
            print("Serviços já cadastrados.")
            servicos = db.query(models.Servico).all()

        # ---- Clientes e Pets de exemplo ----
        if db.query(models.Cliente).count() == 0:
            cliente1 = models.Cliente(
                nome="Maria Silva",
                telefone="(11) 98888-1111",
                email="maria.silva@example.com",
                endereco="Rua das Flores, 123",
            )
            cliente2 = models.Cliente(
                nome="João Pereira",
                telefone="(11) 97777-2222",
                email="joao.pereira@example.com",
                endereco="Av. Brasil, 456",
            )
            db.add_all([cliente1, cliente2])
            db.commit()
            db.refresh(cliente1)
            db.refresh(cliente2)

            pet1 = models.Pet(
                nome="Rex", especie="Cachorro", raca="Labrador", idade=3, cliente_id=cliente1.id
            )
            pet2 = models.Pet(
                nome="Mimi", especie="Gato", raca="Siamês", idade=2, cliente_id=cliente2.id
            )
            db.add_all([pet1, pet2])
            db.commit()
            db.refresh(pet1)
            db.refresh(pet2)

            servicos_db = db.query(models.Servico).all()
            agendamento1 = models.Agendamento(
                cliente_id=cliente1.id,
                pet_id=pet1.id,
                servico_id=servicos_db[0].id,
                data_hora=datetime.utcnow() + timedelta(days=1, hours=2),
                status=models.StatusAgendamento.CONFIRMADO,
            )
            agendamento2 = models.Agendamento(
                cliente_id=cliente2.id,
                pet_id=pet2.id,
                servico_id=servicos_db[1].id,
                data_hora=datetime.utcnow() + timedelta(hours=5),
                status=models.StatusAgendamento.PENDENTE,
                origem_publica=1,
            )
            db.add_all([agendamento1, agendamento2])
            db.commit()
            print("Clientes, pets e agendamentos de exemplo criados.")
        else:
            print("Clientes já cadastrados.")

    finally:
        db.close()


if __name__ == "__main__":
    run_seed()
