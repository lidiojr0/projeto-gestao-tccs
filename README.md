# SGTCC — Sistema de Gestão de TCCs

Sistema de Gestão de Trabalhos de Conclusão de Curso desenvolvido para a disciplina **GAC116 – Programação Web**.
A interface web foi construída em **Next.js** e consome a API REST em **Django REST Framework** fornecida pela disciplina.

O repositório reúne as duas partes da aplicação:

| Pasta | Conteúdo |
|---|---|
| [`backend/`](backend/) | API REST em Django REST Framework fornecida pela disciplina (sem alterações) |
| [`frontend/`](frontend/) | Interface web em Next.js desenvolvida pelo grupo |

## Equipe

- **Lídio Júnior Pereira Batista:** fundação do projeto, identidade visual, camada de serviços, componentes comuns e consultas (unidades, departamentos, cursos, alunos e professores).
- **Pyetro Augusto Malaquias:** módulo de TCCs (listagem, busca, filtros, detalhes, cadastro com upload de PDF, edição e exclusão).
- **João Vitor Givisiez Lessa:** painel de estatísticas com gráficos, alteração de status, página inicial com resumo e fila de avaliação, e revisão final.

## Tecnologias

**Frontend:** Next.js 16 (App Router, Server Components e Cache Components), React 19, TypeScript,
Tailwind CSS 4, Recharts (gráficos) e Lucide (ícones).

**Backend (fornecido):** Python, Django 6 e Django REST Framework, com banco SQLite.

## Funcionalidades

| Funcionalidade | Situação |
|---|---|
| Identidade visual acadêmica, menu lateral responsivo e páginas de erro | ✅ Pronto |
| Consulta e busca de unidades acadêmicas, departamentos e cursos (busca sem acentos) | ✅ Pronto |
| Consulta e busca de alunos (com o TCC de cada um) e professores (orientações e bancas) | ✅ Pronto |
| Paginação e busca mantidas na URL (links compartilháveis) | ✅ Pronto |
| Listagem de TCCs com busca, filtros e link para o PDF | ✅ Pronto |
| Cadastro, edição e exclusão de TCCs com upload de PDF e visualizador embutido | ✅ Pronto |
| Alteração do status dos TCCs (página do TCC, listagem e fila de avaliação, sempre com confirmação) | ✅ Pronto |
| Painel de estatísticas com indicadores, 11 gráficos e impressão | ✅ Pronto |
| Página inicial com resumo e fila de avaliação | ✅ Pronto |

## Telas

| Início | Painel de Estatísticas |
|---|---|
| ![Página inicial com resumo e fila de avaliação](docs/capturas/inicio.png) | ![Painel de Estatísticas com indicadores e gráficos](docs/capturas/painel.png) |

| Listagem de TCCs (filtro por status) | Detalhes do TCC e alteração de status |
|---|---|
| ![Listagem de TCCs com filtros](docs/capturas/tccs.png) | ![Detalhes do TCC com linha do tempo de status](docs/capturas/detalhes.png) |

| Cadastro de TCC | Consulta de alunos |
|---|---|
| ![Formulário de cadastro de TCC](docs/capturas/cadastro.png) | ![Consulta de alunos](docs/capturas/consulta-alunos.png) |

## Rotas

| Rota | Tela |
|---|---|
| `/` | Início: apresentação, atalhos, resumo e fila de avaliação |
| `/painel` | Painel de Estatísticas (indicadores e gráficos) |
| `/tccs` | Listagem de TCCs com busca, filtros, paginação e alteração rápida de status |
| `/tccs/novo` | Cadastro de TCC com upload de PDF |
| `/tccs/[id]` | Detalhes do TCC, visualizador de PDF e alteração de status |
| `/tccs/[id]/editar` | Edição (com substituição do PDF) e exclusão |
| `/alunos` | Consulta de alunos |
| `/professores` | Consulta de professores |
| `/cursos` | Consulta de cursos |
| `/departamentos` | Consulta de departamentos |
| `/unidades-academicas` | Consulta de unidades acadêmicas |

## Pré-requisitos

- **Python 3.12** ou superior (backend)
- **Node.js 20.9** ou superior (frontend)

## Como executar

São dois servidores, cada um em seu terminal.

### 1. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows (Linux/macOS: source venv/bin/activate)
pip install -r requirements.txt
python manage.py migrate
python load.py                 # popula o banco com dados de exemplo
python manage.py runserver     # API em http://127.0.0.1:8000/api/
```

> Nas próximas vezes, basta ativar o `venv` e rodar `python manage.py runserver`.
> Atenção: `python load.py` apaga os dados existentes e recria os dados de exemplo.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local     # no PowerShell: Copy-Item .env.example .env.local
npm run dev                    # http://localhost:3000
```

O endereço da API fica na variável `NEXT_PUBLIC_API_URL` (padrão: `http://127.0.0.1:8000/api`).

### Scripts do frontend

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:3000` |
| `npm run verificar` | Gera os tipos das rotas e verifica TypeScript e ESLint |
| `npm run build` | Gera a versão de produção |
| `npm run start` | Executa a versão de produção (após o `build`) |

## Estrutura do frontend

```
frontend/src/
├── app/             # rotas (cada pasta é uma URL): /, /tccs, /alunos, /professores, /cursos...
├── componentes/
│   ├── comuns/      # peças reutilizáveis: botões, tabela, busca, paginação, avisos, diálogos
│   ├── estrutura/   # barra lateral, logo e rodapé
│   ├── consultas/   # listas das consultas (alunos, professores, cursos, departamentos, unidades)
│   ├── formulario/  # campos de formulário
│   ├── tccs/        # módulo de TCCs: lista, filtros, detalhes, formulário e alteração de status
│   ├── painel/      # indicadores e gráficos do painel de estatísticas
│   └── inicio/      # resumo e fila de avaliação da página inicial
├── servicos/        # comunicação com a API (único lugar que faz requisições)
├── tipos/           # tipos TypeScript dos dados da API
└── utilitarios/     # constantes e funções auxiliares (busca sem acentos, paginação, URLs)
```

**Como os dados são carregados:** as páginas são renderizadas no servidor do Next.js, que consulta a API e
envia o HTML pronto, exibindo um esqueleto de carregamento enquanto os dados chegam. Busca, filtros e
paginação ficam na URL (por exemplo, `/alunos?busca=ana&pagina=2`). Como a API devolve apenas os IDs dos
relacionamentos, o frontend cruza as listas para exibir nomes, siglas e contagens.
