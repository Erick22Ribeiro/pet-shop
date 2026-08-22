# Petshop

Sistema web para divulgacao de servicos e gerenciamento de clientes, pets e
agendamentos de um petshop. O projeto possui um site publico e um painel
administrativo protegido por autenticacao JWT.

## Funcionalidades

- Paginas publicas de inicio, servicos, sobre/contato e solicitacao de agendamento.
- Login administrativo com token JWT.
- Dashboard com metricas do negocio.
- Cadastro, consulta, edicao e exclusao de clientes, pets e servicos.
- Gestao de agendamentos com os status `pendente`, `confirmado`, `concluido` e `cancelado`.
- Banco SQLite criado automaticamente pela API.
- Dados iniciais de demonstracao por meio de um script de seed.

## Tecnologias

### Backend

- Python
- FastAPI
- Uvicorn
- SQLAlchemy
- SQLite
- Pydantic e pydantic-settings
- JWT com `python-jose`
- Hash de senhas com `passlib` e `bcrypt`
- CORS para comunicacao com o frontend

### Frontend

- React
- TypeScript
- Vite
- React Router DOM
- Axios
- Tailwind CSS
- Lucide React
- PostCSS e Autoprefixer

## Pre-requisitos

Instale antes de iniciar:

- Python 3.10 ou superior
- Node.js 18 ou superior e npm
- Git

Confira as versoes instaladas:

```bash
python --version
node --version
npm --version
git --version
```

## Como clonar e executar localmente

### 1. Clonar o repositorio

```bash
git clone https://github.com/ErickRibeiroG/pet-shop.git
cd pet-shop
```

### 2. Configurar o backend

Abra um terminal na raiz do projeto e execute:

#### Windows PowerShell

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m app.seed
python run.py
```

#### macOS/Linux

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m app.seed
python run.py
```

O backend ficara disponivel em `http://localhost:8000`. Mantenha esse terminal
aberto: o servidor roda com recarregamento automatico.

O comando `python -m app.seed` cria as tabelas, o usuario administrador, os
servicos e alguns registros de exemplo. Ele pode ser executado novamente sem
duplicar os dados existentes.

### 3. Configurar o frontend

Abra um **novo terminal** na raiz do projeto:

#### Windows PowerShell

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

#### macOS/Linux

```bash
cd frontend
npm install
npm run dev
```

O frontend ficara disponivel em `http://localhost:5173`.

Por padrao, o frontend ja aponta para `http://localhost:8000`. Para usar outra
URL de API, crie o arquivo `frontend/.env` com:

```env
VITE_API_URL=http://localhost:8000
```

Depois de alterar esse arquivo, reinicie o servidor do Vite.

### 4. Acessar o sistema

- Site publico: [http://localhost:5173](http://localhost:5173)
- Login administrativo: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- API: [http://localhost:8000](http://localhost:8000)
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- ReDoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

Credenciais criadas pelo seed:

```text
Email: admin@petshop.com
Senha: admin123
```

## Comandos uteis

Na pasta `frontend`:

```bash
npm run build    # valida o TypeScript e gera a build de producao
npm run preview  # serve a build localmente para revisao
```

Na pasta `backend`, com o ambiente virtual ativado:

```bash
python -m app.seed  # cria ou completa os dados de demonstracao
python run.py       # inicia a API com reload
```

O arquivo SQLite local e criado em `backend/petshop.db`. Para recomecar a base
de demonstracao do zero, pare a API, remova esse arquivo e execute o seed
novamente.

## Estrutura do projeto

```text
petshop/
|-- backend/
|   |-- app/
|   |   |-- routers/       # Rotas da API por dominio
|   |   |-- auth.py        # Autenticacao e hash de senhas
|   |   |-- database.py    # Conexao e sessoes SQLite
|   |   |-- models.py      # Modelos SQLAlchemy
|   |   |-- schemas.py     # Schemas Pydantic
|   |   |-- main.py        # Aplicacao FastAPI
|   |   `-- seed.py        # Dados iniciais
|   |-- requirements.txt
|   `-- run.py
`-- frontend/
	|-- src/
	|   |-- api/           # Cliente HTTP
	|   |-- components/    # Componentes reutilizaveis
	|   |-- contexts/      # Estado de autenticacao
	|   |-- pages/         # Paginas publicas e administrativas
	|   `-- routes/        # Protecao de rotas
	`-- package.json
```

## Observacoes de seguranca

As credenciais e a chave JWT presentes no codigo sao voltadas para
desenvolvimento e demonstracao. Em producao, use variaveis de ambiente,
troque a `SECRET_KEY`, defina origens CORS especificas e altere a senha do
administrador.
