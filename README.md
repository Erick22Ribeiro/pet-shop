# Sistema Petshop

Sistema para divulgacao de servicos e gerenciamento de agendamentos de um petshop.

## Funcionalidades

- Site publico com Home, Servicos, Sobre/Contato e solicitacao de agendamento.
- Login administrativo com JWT.
- Dashboard com metricas principais.
- CRUD de clientes, pets e servicos.
- Gestao de agendamentos com status: pendente, confirmado, concluido e cancelado.

## Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python -m app.seed
python run.py
```

A API fica em `http://localhost:8000`.

Credenciais criadas pelo seed:

- Email: `admin@petshop.com`
- Senha: `admin123`

## Frontend

```bash
cd frontend
npm.cmd install
npm.cmd run dev
```

O frontend fica em `http://localhost:5173`.

Para apontar para outra API, crie `frontend/.env`:

```env
VITE_API_URL=http://localhost:8000
```
