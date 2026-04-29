petshop/
├── backend/            # API FastAPI (Python)
│   ├── app/
│   │   ├── api/        # Endpoints (v1, routes)
│   │   ├── core/       # Configurações, segurança
│   │   ├── models/     # Modelos do banco de dados (SQLAlchemy/SQLModel)
│   │   ├── schemas/    # Pydantic schemas (Validação)
│   │   ├── services/   # Lógica de negócio
│   │   └── main.py     # Ponto de entrada
│   ├── tests/
│   ├── requirements.txt
│   └── .env
├── frontend/           # Interface do Usuário (React + Vite)
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── main.tsx
│   ├── public/
│   └── package.json
└── README.md           # Documentação do projeto
