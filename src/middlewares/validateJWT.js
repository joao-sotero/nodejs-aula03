// Importa a função para verificar tokens JWT
import {verifyToken} from '../services/jwt.service.js';

// MIDDLEWARE DE AUTENTICAÇÃO
// Middlewares são funções que executam ENTRE a requisição e a resposta
// Este middleware verifica se o usuário tem um token válido antes de acessar rotas protegidas

const validateJWT = (req, res, next) => {
    // EXTRAÇÃO DO TOKEN DO HEADER AUTHORIZATION:
    // O cliente deve enviar: Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
    // req.headers['authorization'] = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    // .split(' ') divide em ["Bearer", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."]
    // [1] pega o segundo elemento (o token sem a palavra "Bearer")
    // O operador ?. (optional chaining) evita erro se authorization for undefined
    const token = req.headers['authorization']?.split(' ')[1];

    // Se não há token, retorna erro 401 (Unauthorized)
    if (!token) {
        return res.status(401).json({ message: 'Token não fornecido.' });
    }

    // Verifica se o token é válido usando o serviço JWT
    // Esta função usa callback (padrão mais antigo do Node.js)
    verifyToken(token, (err, decoded) => {
        if (err) {
            // Se há erro na verificação (token expirado, inválido, etc.)
            console.log('Erro na validação do token:', err);
            return res.status(403).json({ message: 'Token inválido.' });
        }

        // Se o token é válido, adiciona os dados do usuário ao objeto req
        // Isso permite que os próximos middlewares/controllers acessem via req.user
        req.user = decoded;
        
        // next() continua para o próximo middleware ou controller
        // Se não chamarmos next(), a requisição "trava" aqui
        next();
    })
};

// DIFERENÇA ENTRE STATUS 401 E 403:
// 401 (Unauthorized): Usuário não está autenticado (sem token ou token ausente)
// 403 (Forbidden): Usuário está autenticado, mas o token é inválido/expirado

// FLUXO DE UMA REQUISIÇÃO COM JWT:
// 1. Cliente faz login → recebe token
// 2. Cliente envia token no header Authorization
// 3. Este middleware verifica o token
// 4. Se válido, permite acesso → chama next()
// 5. Se inválido, retorna erro e para a requisição

export default validateJWT;
