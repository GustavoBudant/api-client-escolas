# API Client de Escolas

CRUD completo de escolas consumindo a API do [mockapi.io](https://mockapi.io), construído com **Next.js**, **TypeScript**, **Tailwind CSS** e **shadcn/ui**.

O recurso `escola` possui os campos `id`, `nome` e `endereco`.

> No mockapi.io o campo é gravado como `endereco` (sem acento), convenção comum para chaves JSON e nomes de campos. Na interface, o rótulo exibido é **Endereço**.

## Links

- **Produção:** https://api-client-escolas.vercel.app
- **Repositório:** https://github.com/GustavoBudant/api-client-escolas
- **API (mockapi.io):** https://6b0f00d59c7de9cee4072361.mockapi.io/escolas

## Funcionalidades

- Listagem das escolas cadastradas (com estado de carregamento e erro);
- Cadastro de uma nova escola em modal, com validação dos campos;
- Edição de uma escola existente;
- Exclusão com confirmação;
- Feedback das operações via toast;
- Menu de navegação com as páginas **Escolas** e **Sobre**.

## Conceitos da aula neste projeto

| Conceito | Onde aparece |
| -------- | ------------ |
| API RESTful, recurso e endpoint | recurso `escolas` no mockapi.io |
| `GET` (listar) | `listEscolas()` em `src/lib/api/escolas.ts` |
| `POST` (criar) | `createEscola()`, chamado por `handleSave` |
| `PUT` (atualizar) | `updateEscola()`, chamado por `handleSave` |
| `DELETE` (excluir) | `deleteEscola()`, chamado por `handleDelete` |
| `fetch` + `response.json()` | função `request()` em `src/lib/api/escolas.ts` |
| `JSON.stringify` + `Content-Type` | `createEscola()` e `updateEscola()` |
| `"use client"` e eventos `onClick` | `escolas-view.tsx` e diálogos em `src/components/escolas` |
| Objetos/arrays JS x JSON | tipo `Escola` e lista `Escola[]` |
| shadcn/ui | `src/components/ui` (Button, Table, Dialog, AlertDialog) |
| Tailwind CSS | classes utilitárias em todas as telas |

### Roteiro rápido de apresentação

1. Abrir a página e mostrar a listagem carregada via `GET`.
2. Clicar em "Nova escola", preencher e salvar — explicar o `POST` com `JSON.stringify`.
3. Editar o registro criado — explicar o `PUT` com o `id` na URL.
4. Excluir o registro — explicar o `DELETE` com o `id` na URL.
5. Abrir `src/lib/api/escolas.ts` e mostrar a função `request()`, que centraliza `fetch`, cabeçalhos, tratamento de erros e `response.json()`.

## Stack

| Tecnologia   | Uso                                  |
| ------------ | ------------------------------------ |
| Next.js 16   | App Router, Server e Client Components |
| TypeScript   | Tipagem da aplicação e do cliente de API |
| Tailwind CSS | Estilização                          |
| shadcn/ui    | Componentes de interface             |
| Sonner       | Notificações (toasts)                |

## API

A aplicação consome um recurso do mockapi.io no formato:

```
https://<seu-projeto>.mockapi.io/escolas
```

> Alguns projetos do mockapi.io incluem `/api/v1` antes do recurso (ex.: `https://<seu-projeto>.mockapi.io/api/v1/escolas`). Use exatamente a URL exibida no painel do mockapi.

| Operação | Método   | Endpoint         | Corpo enviado          |
| -------- | -------- | ---------------- | ---------------------- |
| Listar   | `GET`    | `/escolas`       | —                      |
| Criar    | `POST`   | `/escolas`       | `{ "nome", "endereco" }` |
| Alterar  | `PUT`    | `/escolas/:id`   | `{ "nome", "endereco" }` |
| Excluir  | `DELETE` | `/escolas/:id`   | —                      |

## Como rodar localmente

Pré-requisitos: Node.js 20+ e npm.

```bash
# 1. Clone o repositório
git clone <url-do-repositorio>
cd api-client-escolas

# 2. Instale as dependências
npm install

# 3. Configure a variável de ambiente
cp .env.example .env.local
# edite .env.local e informe a URL do recurso do mockapi.io

# 4. Rode em modo de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Variável de ambiente

| Variável              | Descrição                                                          |
| --------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL` | URL completa do recurso `escolas` no mockapi.io, **incluindo** o nome do recurso. |

Exemplo:

```env
NEXT_PUBLIC_API_URL="https://67a1b2c3d4e5f6.mockapi.io/escolas"
```

## Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new).
2. Em **Environment Variables**, adicione `NEXT_PUBLIC_API_URL` com a URL do mockapi.io.
3. Clique em **Deploy**. A URL de produção será algo como `https://api-client-escolas.vercel.app`.

Alternativamente, via CLI:

```bash
npm i -g vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_API_URL production
vercel --prod
```

## Estrutura do projeto

```
src/
├── app/
│   ├── layout.tsx          # Layout raiz + Toaster
│   └── page.tsx            # Página inicial
├── components/
│   ├── escolas/
│   │   ├── escolas-view.tsx      # Estado e orquestração do CRUD
│   │   ├── escolas-table.tsx     # Tabela de listagem
│   │   ├── escola-form-dialog.tsx # Modal de criação/edição
│   │   └── escola-delete-dialog.tsx # Confirmação de exclusão
│   └── ui/                 # Componentes shadcn/ui
└── lib/
    └── api/
        └── escolas.ts      # Cliente da API (GET, POST, PUT, DELETE)
```

## Scripts

```bash
npm run dev     # ambiente de desenvolvimento
npm run build   # build de produção
npm run start   # servir o build de produção
npm run lint    # lint
```
