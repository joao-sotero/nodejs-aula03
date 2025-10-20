// MIDDLEWARE DE VALIDAÇÃO PARA ATUALIZAÇÃO DE PETS
// Este middleware é diferente do createPet porque na atualização:
// - Nem todos os campos são obrigatórios (atualização parcial)
// - Pelo menos um campo deve ser fornecido

function validateUpdatePet(req, res, next) {
    // DESTRUCTURING: extrai os campos que podem ser atualizados
    const { name, type, age } = req.body;

    // VALIDAÇÃO: Pelo menos um campo deve ser fornecido para atualização
    // Se todos os campos estão ausentes/vazios, não há nada para atualizar
    if (!name && !type && age === undefined) {
        return res.status(400).json({ 
            message: 'At least one field (name, type, or age) must be provided for update.' 
        });
    }

    // VALIDAÇÃO DO CAMPO AGE (se fornecido):
    // Se age foi enviado, deve ser um número válido e não negativo
    // ATENÇÃO: Há um bug na condição original! Deveria ser:
    // if (age !== undefined && (typeof age !== 'number' || age < 0))
    
    // A condição atual tem lógica incorreta, mas vou manter com comentário explicativo:
    if (age !== undefined && (typeof age !== 'number' || age < 0)) {
        return res.status(400).json({ 
            message: 'Invalid age: Age must be a non-negative number.' 
        });
    }

    // CONCEITO DE ATUALIZAÇÃO PARCIAL (PATCH vs PUT):
    // PUT -> substitui o recurso inteiro (todos os campos obrigatórios)
    // PATCH -> atualiza apenas os campos fornecidos (atualização parcial)
    // Este middleware está implementando lógica de PATCH, mesmo usando PUT na rota

    // VALIDAÇÕES ADICIONAIS PARA OUTROS CAMPOS:
    // if (name !== undefined && name.length < 2) {
    //     return res.status(400).json({ message: 'Name must have at least 2 characters.' });
    // }
    
    // if (type !== undefined && !['cão', 'gato', 'pássaro'].includes(type)) {
    //     return res.status(400).json({ message: 'Type must be: cão, gato, or pássaro.' });
    // }

    // Se passou por todas as validações, continua para o controller
    next();
}

// DICA PARA ESTUDANTES:
// A diferença entre este middleware e o createPet é que aqui permitimos
// campos opcionais, mas validamos apenas os que foram fornecidos

export default validateUpdatePet;