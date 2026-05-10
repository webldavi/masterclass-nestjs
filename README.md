# 🚀 NestJS Fundamentals

Projeto desenvolvido durante a aula **Fundamentos do NestJS**, ministrada por **Diego Fernandes** no canal da Rocketseat.

Este repositório foi criado com o objetivo de estudar os fundamentos do framework **NestJS**, aplicando conceitos modernos de desenvolvimento backend com **TypeScript**, **Prisma ORM** e **arquitetura modular**.

---

## 📚 Conteúdos estudados

Durante o desenvolvimento deste projeto foram praticados os seguintes conceitos:

- Estruturação de projetos com NestJS
- Controllers
- Services
- Modules
- Repository Pattern
- Dependency Injection
- DTOs
- Interfaces
- Validação de dados
- Prisma ORM
- Banco de dados com SQLite
- Arquitetura escalável para APIs REST

---

## 🛠️ Tecnologias utilizadas

- [NestJS](https://nestjs.com/?utm_source=chatgpt.com)
- [Node.js](https://nodejs.org/?utm_source=chatgpt.com)
- [TypeScript](https://www.typescriptlang.org/?utm_source=chatgpt.com)
- [Prisma ORM](https://www.prisma.io/?utm_source=chatgpt.com)
- [SQLite](https://www.sqlite.org/?utm_source=chatgpt.com)
- [Class Validator](https://github.com/typestack/class-validator?utm_source=chatgpt.com)

---

## 📁 Estrutura do projeto

```bash
src/
├── database/
│   └── generated/
│
├── users/
│   ├── dtos/
│   ├── interfaces/
│   ├── users.controller.ts
│   ├── users.module.ts
│   ├── users.repository.ts
│   └── users.service.ts
│
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts

prisma/
└── schema.prisma
```

---

## ⚙️ Como executar

### Clone o projeto

```bash
git clone https://github.com/seu-usuario/masterclass-nest.git
```

---

### Entre na pasta

```bash
cd masterclass-nest
```

---

### Instale as dependências

```bash
npm install
```

---

### Execute as migrations do Prisma

```bash
npx prisma migrate dev
```

---

### Rode a aplicação

```bash
npm run start:dev
```

Servidor disponível em:

```bash
http://localhost:3000
```

---

## 🎯 Objetivo

Este projeto foi desenvolvido exclusivamente para **aprendizado**, acompanhando a aula da Rocketseat para aprofundar conhecimentos em **NestJS** e boas práticas no desenvolvimento backend.

---

## 🎥 Aula de referência

[Fundamentos do NestJS | Diego Fernandes (Rocketseat)](https://www.youtube.com/watch?v=TRa55WbWnvQ&utm_source=chatgpt.com)

---

## 👨‍💻 Autor

**Luís Davi**  
🌐 [luisdavi.vercel.app](https://luisdavi.vercel.app)
