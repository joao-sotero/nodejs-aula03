// Importa a biblioteca jsonwebtoken para trabalhar com tokens JWT
import jwt from 'jsonwebtoken';

// SERVIÇO JWT (JSON Web Token)
// JWT é um padrão para transmitir informações de forma segura entre partes
// É composto por 3 partes separadas por pontos: header.payload.signature

// FUNÇÃO PARA CRIAR UM TOKEN JWT
export const createToken = (payload) => {
    // jwt.sign() cria um novo token
    // Parâmetros:
    // 1. payload: dados que queremos incluir no token (ex: {email: 'user@email.com'})
    // 2. secret: chave secreta para assinar o token (deve estar no .env)
    // 3. options: configurações adicionais (tempo de expiração, algoritmo, etc.)
    
    return jwt.sign(
        payload,                     // Dados do usuário (sem informações sensíveis!)
        process.env.JWT_SECRET,      // Chave secreta do arquivo .env
        { expiresIn: '1h' }          // Token expira em 1 hora
    );
}

// FUNÇÃO PARA VERIFICAR SE UM TOKEN É VÁLIDO
export const verifyToken = (token, callback) => {
    // jwt.verify() verifica se o token:
    // 1. Foi assinado com nossa chave secreta
    // 2. Não foi modificado
    // 3. Não expirou
    // 4. Tem formato válido
    
    jwt.verify(
        token,                       // Token a ser verificado
        process.env.JWT_SECRET,      // Mesma chave usada para criar o token
        callback                     // Função callback que será executada com o resultado
    );
}

// COMO FUNCIONA O JWT:
// 1. Usuário faz login com credenciais válidas
// 2. Servidor cria um token com createToken() contendo dados do usuário
// 3. Cliente armazena o token (localStorage, sessionStorage, cookie)
// 4. Cliente envia o token em cada requisição no header Authorization
// 5. Servidor verifica o token com verifyToken() antes de permitir acesso

// ESTRUTURA DE UM TOKEN JWT:
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InVzZXJAZW1haWwuY29tIiwiaWF0IjoxNjk5ODc2NTQzLCJleHAiOjE2OTk4ODAxNDN9.signature

// VANTAGENS DO JWT:
// - Stateless (não precisa armazenar sessões no servidor)
// - Pode ser verificado sem consultar banco de dados
// - Contém informações do usuário
// - Padrão da indústria

// CUIDADOS COM JWT:
// - Nunca incluir senhas ou dados sensíveis no payload
// - Usar HTTPS em produção
// - Definir tempo de expiração adequado
// - Manter a chave secreta segura
