// Importa o serviço responsável por criar tokens JWT
import { createToken } from '../services/jwt.service.js';

// CONTROLLER DE AUTENTICAÇÃO
// Controllers são responsáveis por receber a requisição HTTP, processar os dados
// e retornar uma resposta adequada

export const login = (req, res) => {
    // DESTRUCTURING: extrai email e password do corpo da requisição
    // É equivalente a: const email = req.body.email; const password = req.body.password;
    const { email, password } = req.body;

    // ATENÇÃO: Este código tem um erro! A variável 'tutor' não está definida
    // Deveria ter algo como: const tutor = tutorRepository.findByEmail(email);
    // Por enquanto está comentado para não quebrar a aplicação
    // tutor = tutor.findByEmail(email);

    // Simulação simples de validação de credenciais
    // Em uma aplicação real, você:
    // 1. Buscaria o usuário no banco de dados pelo email
    // 2. Compararia a senha usando hash (bcrypt, por exemplo)
    // 3. NUNCA armazenaria senhas em texto plano!

    // if(!tutor){
    //     return res.status(401).json({ message: 'Credenciais inválidas.' });
    // }

    // VALIDAÇÃO SIMPLIFICADA PARA DEMONSTRAÇÃO:
    // Em produção, NUNCA faça comparação direta de senhas!
    // Use bibliotecas como bcrypt para hash das senhas
    if (email === 'admin@petshop.com' && password === '123456') {
        // Cria um token JWT contendo o email do usuário
        // O token é assinado com uma chave secreta (JWT_SECRET do .env)
        const token = createToken({ email });
        
        // Status 200 (OK) e retorna o token para o cliente
        return res.json({ token });
    }

    // Status 401 (Unauthorized) - credenciais inválidas
    // Sempre retorne a mesma mensagem para email ou senha incorretos
    // Isso evita que atacantes descubram emails válidos no sistema
    return res.status(401).json({ message: 'Credenciais inválidas.' });
}

// CÓDIGOS DE STATUS HTTP IMPORTANTES:
// 200 - OK (sucesso)
// 201 - Created (recurso criado)
// 400 - Bad Request (dados inválidos)
// 401 - Unauthorized (não autenticado)
// 403 - Forbidden (autenticado, mas sem permissão)
// 404 - Not Found (recurso não encontrado)
// 500 - Internal Server Error (erro no servidor)
