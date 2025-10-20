// Importações das rotas específicas e middlewares
import express from 'express';
import routerPet from './pet.route.js';          // Rotas relacionadas aos pets (CRUD)
import routerAuth from './auth.route.js';        // Rotas de autenticação (login)
import validateJWT from '../middlewares/validateJWT.js'; // Middleware para validar tokens JWT
//import routerTutor from './tutor.router.js';    // Futuras rotas para tutores (comentado)

// Cria um roteador principal que vai agrupar todas as rotas da aplicação
// Router() é uma mini-aplicação Express que pode conter middlewares e rotas
const routers = express.Router();

// ESTRUTURA DE ROTAS DA API:
// Todas as rotas /pets/* precisam de autenticação (validateJWT middleware)
// Isso significa que para acessar qualquer endpoint de pets, é preciso enviar um token válido
routers.use('/pets', validateJWT, routerPet);

// As rotas /auth/* NÃO precisam de autenticação (faz sentido, pois aqui o usuário vai fazer login)
// Exemplo: POST /auth/login para obter o token
routers.use('/auth', routerAuth);

// Rota futura para tutores (proprietários dos pets) - ainda não implementada
//routers.use('/tutor', routerTutor);

// MIDDLEWARE CHAIN (CADEIA DE MIDDLEWARES):
// Quando uma requisição chega em /pets/qualquercoisa:
// 1º -> validateJWT (verifica se o token é válido)
// 2º -> routerPet (processa a requisição específica do pet)

export default routers;