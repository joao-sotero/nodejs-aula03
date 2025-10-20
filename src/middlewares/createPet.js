// MIDDLEWARE DE VALIDAÇÃO PARA CRIAÇÃO DE PETS
// Este middleware executa ANTES do controller de criação
// Garante que os dados enviados pelo cliente estão corretos

function validateCreatePet(req, res, next) {
    // DESTRUCTURING: extrai name, type e age do corpo da requisição
    const { name, type, age } = req.body;

    // VALIDAÇÃO DE CAMPOS OBRIGATÓRIOS:
    // Verifica se name, type existem e se age não é undefined
    // Note que age pode ser 0 (válido), por isso usamos age === undefined
    if (!name || !type || age === undefined) {
        // Status 400 (Bad Request) para dados inválidos ou ausentes
        return res.status(400).json({ 
            message: 'Missing required pet information: name, type, and age are required.' 
        });
    }

    // VALIDAÇÃO DE TIPO E VALOR:
    // Verifica se age é um número e se não é negativo
    // typeof age !== 'number' -> garante que é um número
    // age < 0 -> garante que não é negativo (pet não pode ter idade negativa)
    if(typeof age !== 'number' || age < 0) {
        return res.status(400).json({ 
            message: 'Invalid age: Age must be a non-negative number.' 
        });
    }

    // VALIDAÇÕES ADICIONAIS QUE PODERIAM SER FEITAS:
    // - Verificar se name tem pelo menos 2 caracteres
    // - Validar se type está em uma lista permitida (cão, gato, etc.)
    // - Limitar age a um valor máximo razoável
    
    // Exemplo:
    // if (name.length < 2) {
    //     return res.status(400).json({ message: 'Name must have at least 2 characters.' });
    // }
    
    // Se chegou até aqui, todos os dados estão válidos
    // next() passa o controle para o próximo middleware/controller
    next();
}

// IMPORTANTE: Por que validar os dados?
// 1. Segurança: evita dados maliciosos
// 2. Consistência: garante que o banco sempre tenha dados corretos
// 3. Experiência do usuário: retorna erros claros imediatamente
// 4. Economia de recursos: não processa dados inválidos

export default validateCreatePet;