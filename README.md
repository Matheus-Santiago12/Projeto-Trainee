# Pokédex — Projeto Trainee Serra Jr.

Aplicação web de Pokédex desenvolvida no Projeto Trainee 2026.2 da Serra Jr. O usuário pode criar uma conta, fazer login, pesquisar Pokémons pela PokéAPI e salvar seus favoritos no banco de dados.

![Tela inicial](./home.png)

## Funcionalidades

- Cadastro e login de usuários com senha criptografada (`bcryptjs`) e autenticação via JWT.
- Listagem de Pokémons consumindo a PokéAPI, com busca por nome e paginação ("Mostrar Mais").
- Marcar e desmarcar Pokémons como favoritos, salvando os dados por usuário no MySQL.
- Tela dedicada de favoritos listando apenas os Pokémons salvos pelo usuário logado, com opção de remover.
- Rotas protegidas na API para gerenciar favoritos e atualizar ou excluir a conta do usuário.

## Backend (API)

- **Node.js**, **TypeScript** e **Fastify**
- **Prisma** (`@prisma/client` e `@prisma/adapter-mariadb`)
- **MySQL**
- **Zod** (`fastify-type-provider-zod`) para validação e serialização
- **@fastify/jwt** para autenticação via token
- **bcryptjs** para hash de senhas
- **@fastify/static** para servir o build do frontend

## Frontend (Web)

- **React** e **Vite**
- **TypeScript**
- **Tailwind CSS** (`@tailwindcss/vite`)
- **React Router** (`react-router`)
- **PokéAPI** para consulta de dados e imagens dos Pokémons

## Como rodar localmente

É necessário ter o **Node.js** e um servidor **MySQL** rodando na máquina com um banco criado.

### 1. Instalar as dependências

```bash
npm install

cd back-end
npm install
```

### 2. Configurar as variáveis de ambiente

Crie o arquivo `back-end/.env` com a URL do seu MySQL (usando o prefixo `mysql://`) e uma chave para o JWT:

```env
DATABASE_URL="mysql://usuario:senha@localhost:3306/nome_do_banco"
JWT_KEY="sua_chave_secreta"
```

### 3. Preparar o banco com o Prisma

Dentro da pasta `back-end/`:

```bash
npx prisma generate
npx prisma db push --config ./prisma7.config.ts
```

### 4. Rodar o projeto

**Modo desenvolvimento (2 terminais):**

No terminal 1 (API na porta `3000`):
```bash
cd back-end
npm run dev
```

No terminal 2 (Vite na porta `5173`, com proxy automático de `/api` para `localhost:3000`):
```bash
npm run dev
```

Acesse `http://localhost:5173`.

**Modo build integrado (tudo servido pelo Fastify na porta `3000`):**

Na raiz do projeto, gere o build e copie o conteúdo de `dist/` para `back-end/static/`:
```bash
npm run build
```

No PowerShell:
```powershell
Copy-Item -Path "dist\*" -Destination "back-end\static" -Recurse -Force
```

Depois, inicie o servidor em `back-end/`:
```bash
cd back-end
npm run serve
```

Acesse `http://localhost:3000`.

## Equipe

- João Daniel Faria Malta
- João Pedro Cabral Silva
- Matheus de Oliveira Santiago
