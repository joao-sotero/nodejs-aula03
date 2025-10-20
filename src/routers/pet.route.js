// Importações necessárias para as rotas de pets
import express from 'express';
import * as petController from '../controllers/pet.controller.js'; // Todos os controladores de pet
import validateCreatePet from '../middlewares/createPet.js';     // Validação para criação de pets
import validateUpdatePet from '../middlewares/updatePet.js';     // Validação para atualização de pets

// Cria um roteador específico para operações com pets
const routerPet = express.Router();

// DEFINIÇÃO DAS ROTAS CRUD PARA PETS:
// Lembrando: CRUD = Create, Read, Update, Delete

// GET /pets - Lista todos os pets
// Método HTTP: GET (usado para BUSCAR/CONSULTAR dados)
routerPet.get('/', petController.getAllPets);

// GET /pets/:id - Busca um pet específico pelo ID
// O :id é um parâmetro de rota, acessível via req.params.id
// Exemplo: GET /pets/1 -> req.params.id será "1"
routerPet.get('/:id', petController.getPetById);

// POST /pets - Cria um novo pet
// Método HTTP: POST (usado para CRIAR novos recursos)
// validateCreatePet middleware executa ANTES do controller para validar os dados
// Se a validação falhar, o controller nem é executado
routerPet.post('/', validateCreatePet, petController.createPet);

// PUT /pets/:id - Atualiza um pet existente completamente
// Método HTTP: PUT (usado para ATUALIZAR um recurso inteiro)
// validateUpdatePet verifica se os dados estão corretos antes de atualizar
routerPet.put('/:id', validateUpdatePet, petController.updatePet);

// DELETE /pets/:id - Remove um pet
// Método HTTP: DELETE (usado para DELETAR recursos)
// Exemplo: DELETE /pets/3 -> vai deletar o pet com ID 3
routerPet.delete('/:id', petController.deletePet);

// IMPORTANTE: A ordem dos middlewares importa!
// 1º -> Validação (se houver)
// 2º -> Controller (lógica de negócio)

export default routerPet;