# 🐾 Pet Shop API - Node.js Express

Uma API RESTful para gerenciamento de pets desenvolvida com Node.js e Express, criada para fins educacionais.

## 📋 Sobre o Projeto

Este projeto é uma API simples que demonstra conceitos fundamentais do desenvolvimento backend:
- **CRUD Operations** (Create, Read, Update, Delete)
- **Autenticação JWT** (JSON Web Tokens)
- **Middlewares** personalizados
- **Validação de dados**
- **Arquitetura em camadas** (Routes, Controllers, Services, Models)
- **Repository Pattern** para acesso a dados

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web minimalista
- **JWT (jsonwebtoken)** - Autenticação e autorização
- **dotenv** - Gerenciamento de variáveis de ambiente
- **Nodemon** - Reinicialização automática durante desenvolvimento

## 📁 Estrutura do Projeto

```
src/
├── controllers/           # Lógica de controle das requisições
│   ├── auth.controller.js # Controlador de autenticação
│   └── pet.controller.js  # Controlador de pets (CRUD)
├── middlewares/           # Middlewares personalizados
│   ├── createPet.js       # Validação para criação de pets
│   ├── updatePet.js       # Validação para atualização de pets
│   └── validateJWT.js     # Middleware de autenticação JWT
├── models/                # Camada de dados
│   ├── PetRepository.js   # Repository para operações com pets
│   └── pets.json          # "Banco de dados" em JSON
├── routers/               # Definição das rotas
│   ├── auth.route.js      # Rotas de autenticação
│   ├── pet.route.js       # Rotas de pets
│   └── index.js           # Centralizador de rotas
├── services/              # Serviços da aplicação
│   └── jwt.service.js     # Serviço JWT (criar/verificar tokens)
├── app.js                 # Configuração da aplicação Express
└── server.js              # Ponto de entrada da aplicação
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Passo a passo

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd AulaNode/Aula03
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
Crie um arquivo `.env` na raiz do projeto:
```env
PORT=3000
JWT_SECRET=your_jwt_secret_key
```

4. **Execute a aplicação**

**Desenvolvimento (com auto-reload):**
```bash
npm run dev
```

**Produção:**
```bash
npm start
```

5. **Acesse a API**
```
http://localhost:3000
```

## 📚 Endpoints da API

### 🔐 Autenticação

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| POST | `/auth/login` | Fazer login e obter token JWT | `{"email": "admin@petshop.com", "password": "123456"}` |

### 🐕 Pets (Requer Autenticação)

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| GET | `/pets` | Listar todos os pets | - |
| GET | `/pets/:id` | Buscar pet por ID | - |
| POST | `/pets` | Criar novo pet | `{"name": "Rex", "type": "dog", "age": 3}` |
| PUT | `/pets/:id` | Atualizar pet | `{"name": "Rex", "type": "dog", "age": 4}` |
| DELETE | `/pets/:id` | Deletar pet | - |

## 🔑 Como Usar a Autenticação

1. **Faça login** para obter o token:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@petshop.com", "password": "123456"}'
```

2. **Use o token** nas requisições protegidas:
```bash
curl -X GET http://localhost:3000/pets \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"
```

## 📝 Exemplos de Uso

### Criar um novo pet
```bash
curl -X POST http://localhost:3000/pets \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "name": "Bolinha",
    "type": "cão",
    "age": 2
  }'
```

### Listar todos os pets
```bash
curl -X GET http://localhost:3000/pets \
  -H "Authorization: Bearer SEU_TOKEN"
```

### Atualizar um pet
```bash
curl -X PUT http://localhost:3000/pets/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{
    "name": "Bolinha Atualizada",
    "age": 3
  }'
```

## 🏗️ Arquitetura e Padrões

### Repository Pattern
O projeto utiliza o **Repository Pattern** para abstrair o acesso aos dados. Atualmente, os dados são armazenados em um arquivo JSON, mas podem ser facilmente migrados para um banco de dados real.

### Middleware Chain
As requisições passam por uma cadeia de middlewares:
1. **Autenticação** (`validateJWT`) - Verifica se o token é válido
2. **Validação** (`validateCreatePet`, `validateUpdatePet`) - Valida os dados de entrada
3. **Controller** - Processa a lógica de negócio

### Separação de Responsabilidades
- **Routes**: Definem os endpoints e middlewares
- **Controllers**: Processam as requisições e retornam respostas
- **Services**: Contêm lógica de negócio reutilizável
- **Models**: Gerenciam o acesso aos dados

## 🔒 Segurança

- **JWT Authentication**: Tokens com expiração de 1 hora
- **Middleware de Validação**: Validação de dados de entrada
- **Headers Authorization**: Padrão Bearer Token
- **Tratamento de Erros**: Respostas padronizadas para diferentes cenários

## 📊 Status Codes Utilizados

| Code | Significado | Quando é usado |
|------|-------------|----------------|
| 200 | OK | Operação realizada com sucesso |
| 201 | Created | Recurso criado com sucesso |
| 400 | Bad Request | Dados inválidos ou ausentes |
| 401 | Unauthorized | Token não fornecido |
| 403 | Forbidden | Token inválido ou expirado |
| 404 | Not Found | Recurso não encontrado |
| 500 | Internal Server Error | Erro interno do servidor |

## 🐛 Tratamento de Erros

A API possui tratamento robusto de erros:
- **Validação de entrada**: Middleware valida dados antes do processamento
- **Try/Catch**: Captura erros assíncronos nos controllers
- **Respostas padronizadas**: Mensagens de erro consistentes
- **Logs**: Erros são registrados no console para debugging

## 🎓 Conceitos Aprendidos

Este projeto aborda conceitos essenciais para desenvolvimento backend:

- **RESTful APIs**: Padrões REST para APIs
- **Autenticação JWT**: Como implementar autenticação stateless
- **Middlewares**: Funções que executam entre requisição e resposta
- **Async/Await**: Programação assíncrona em JavaScript
- **Repository Pattern**: Padrão para acesso a dados
- **Validação de dados**: Importância de validar entrada do usuário
- **Arquitetura em camadas**: Separação de responsabilidades
- **Variáveis de ambiente**: Configuração segura da aplicação

## 🚀 Próximos Passos

Melhorias que podem ser implementadas:

- [ ] Integração com banco de dados real (PostgreSQL)
- [ ] Criptografia de senhas com bcrypt
- [ ] Paginação para listagem de pets
- [ ] Upload de imagens dos pets
- [ ] Testes automatizados (Jest)
- [ ] Documentação com Swagger
- [ ] Rate limiting
- [ ] Logs estruturados
- [ ] Docker containerization

---

## 🎯 Desafio para Estudantes

Quer praticar e expandir seus conhecimentos? Temos um **desafio completo** para você implementar um sistema de **Pet Shop com Tutores**!

### � O que você vai aprender:
- Relacionamentos entre entidades (Pet ↔ Tutor)
- Autenticação baseada em usuário
- Controle de acesso e autorização
- Validações mais complexas
- Arquitetura escalável

### 🚀 Como participar:
1. **Leia o desafio completo**: [`DESAFIO.md`](./DESAFIO.md)
2. **Escolha seu nível**: Básico, Intermediário, Avançado ou Expert
3. **Implemente passo a passo** seguindo o guia
4. **Teste e documente** suas implementações

**� [CLIQUE AQUI PARA VER O DESAFIO COMPLETO](./DESAFIO.md)**

---

## 👨‍💻 Autor

Desenvolvido para fins educacionais - Aula Node.js

## 📄 Licença

Este projeto está sob a licença ISC.

---

💡 **Dica para Estudantes**: Este README serve como documentação do projeto e guia de estudos. Cada seção explica não apenas "como fazer", mas também "por que fazer" dessa forma.
