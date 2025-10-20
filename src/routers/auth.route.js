// Importações para as rotas de autenticação
import express from 'express';
import * as authController from '../controllers/auth.controller.js';

// Cria um roteador específico para operações de autenticação
const routerAuth = express.Router();

// ROTAS DE AUTENTICAÇÃO:

// POST /auth/login - Endpoint para fazer login
// Método HTTP: POST porque estamos "criando" uma sessão/token
// O usuário envia email e senha no body, e recebe um token JWT de volta
routerAuth.post('/login', authController.login);

// TODO: Implementar logout
// O logout em APIs com JWT normalmente é feito pelo cliente (frontend)
// que simplesmente para de enviar o token nas requisições
// Mas podemos implementar uma blacklist de tokens se necessário
//routerAuth.post('/logout', authController.logout);

// DICA PARA ESTUDANTES:
// Em APIs REST, as rotas de autenticação geralmente não precisam de middleware de validação de token
// porque é aqui que o usuário VAI OBTER o token pela primeira vez!

export default routerAuth;