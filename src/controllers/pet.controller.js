// Importa a classe Repository que gerencia os dados dos pets
import Repository from "../models/PetRepository.js";

// Cria uma instância do repositório para acessar os dados
// Em uma aplicação maior, isso seria injetado via dependency injection
const petRepository = new Repository();

// CONTROLLERS: Responsáveis por:
// 1. Receber dados da requisição HTTP
// 2. Chamar a lógica de negócio (repository/services)
// 3. Retornar resposta HTTP adequada

// GET /pets - Busca todos os pets
export const getAllPets = async (req, res) => {
    try {
        // Chama o método read() do repository para buscar os dados
        // await é usado porque read() retorna uma Promise (operação assíncrona)
        const data = await petRepository.read();
        
        // Status 200 (OK) e retorna apenas o array de pets
        res.status(200).json(data.pets);
    } catch (err) {
        // Em caso de erro, registra no console para debugging
        console.log(err)
        // Status 500 (Internal Server Error) para erros não esperados
        res.status(500).json({ message: 'Error retrieving pets' });
    }
};

// GET /pets/:id - Busca um pet específico pelo ID
export const getPetById = async (req, res) => {
    try {
        const data = await petRepository.read();
        
        // req.params.id vem da URL (ex: /pets/1 -> id = "1")
        // parseInt() converte string para número
        const index = data.pets.findIndex(pet => pet.id === parseInt(req.params.id));
        
        // MELHORIA SUGERIDA: Verificar se o pet foi encontrado
        // if (index === -1) {
        //     return res.status(404).json({ message: 'Pet not found' });
        // }
        
        res.status(200).json(data.pets[index]);
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Error retrieving pets' });
    }
};

// POST /pets - Cria um novo pet
export const createPet = async (req, res, next) => {
    try {
        // req.body contém os dados enviados pelo cliente (JSON)
        const newPet = req.body;
        
        // Chama o método create() passando os dados do pet
        const data = await petRepository.create(newPet.name, newPet.type, newPet.age);
        
        // Status 201 (Created) para recursos criados com sucesso
        res.status(201).json(data);

        // next() chama o próximo middleware na cadeia (se houver)
        // Usado para executar ações após a criação (logs, notificações, etc.)
        next();
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Error creating pet' });
    }
};

// PUT /pets/:id - Atualiza um pet existente
export const updatePet = async (req, res) => {
    try {
        const updatedPet = req.body;
        
        // Chama update() passando o ID (da URL) e os novos dados (do body)
        const data = await petRepository.update(
            parseInt(req.params.id), 
            updatedPet.name, 
            updatedPet.type, 
            updatedPet.age
        );
        
        // MELHORIA SUGERIDA: Verificar se o pet existe
        // if (!data) {
        //     return res.status(404).json({ message: 'Pet not found' });
        // }
        
        res.status(200).json(data);
    } catch (err) {
        console.log(err)
        res.status(500).json({ message: 'Error updating pet' });
    }
};

// DELETE /pets/:id - Remove um pet
export const deletePet = async (req, res) => {
    try {
        // Chama delete() passando o ID do pet a ser removido
        const data = await petRepository.delete(parseInt(req.params.id));
        
        // MELHORIA SUGERIDA: Verificar se o pet existia
        // if (!data) {
        //     return res.status(404).json({ message: 'Pet not found' });
        // }
        
        res.status(200).json(data);
    } catch(err) {
        console.log(err)
        res.status(500).json({ message: 'Error deleting pet' });
    }
};

// PADRÃO TRY/CATCH:
// - try: código que pode gerar erro
// - catch: captura e trata o erro
// Sempre que trabalhar com operações assíncronas (banco de dados, APIs externas)
// use try/catch para evitar que a aplicação pare de funcionar