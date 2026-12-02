# SGTCC — Sistema de Gestão de TCCs

Sistema de Gestão de Trabalhos de Conclusão de Curso desenvolvido para a disciplina GAC116 – Programação Web.
O repositório reúne as duas partes da aplicação:

| Pasta | Conteúdo |
|---|---|
| [`backend/`](backend/) | API REST em Django REST Framework fornecida pela disciplina (sem alterações) |
| [`frontend/`](frontend/) | Interface web em Next.js desenvolvida pelo grupo |

## Equipe

- Lídio Júnior Pereira Batista
- Pyetro Augusto Malaquias
- João Vitor Givisiez Lessa

## Como executar

### 1. Backend (Python 3.12 ou superior)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows (Linux/macOS: source venv/bin/activate)
pip install -r requirements.txt
python manage.py migrate
python load.py                 # popula o banco com dados de exemplo
python manage.py runserver     # API em http://127.0.0.1:8000/api/
```

### 2. Frontend (Node.js 20.9 ou superior)

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env.local     # no PowerShell: Copy-Item .env.example .env.local
npm run dev                    # http://localhost:3000
```

> Documentação completa em construção.
