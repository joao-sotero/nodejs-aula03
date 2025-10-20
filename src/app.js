// Importações necessárias para configurar a aplicação
import dotenv from 'dotenv'    // Para carregar variáveis de ambiente do arquivo .env
import express from 'express'  // Framework web para Node.js
import routers from './routers/index.js'; // Importa todas as rotas da aplicação

// Carrega as variáveis de ambiente do arquivo .env para process.env
// Exemplo: se temos JWT_SECRET=minhasenha no .env, podemos acessar via process.env.JWT_SECRET
dotenv.config();

// Cria uma instância da aplicação Express
// Express é um framework que facilita a criação de APIs e servidores web
const app = express()

// MIDDLEWARE: função que executa entre a requisição e a resposta
// express.json() permite que nossa API entenda requisições com corpo em formato JSON
// Quando alguém faz um POST com dados JSON, este middleware converte para req.body
app.use(express.json());

// IMPORTANTE: Como acessar dados de uma requisição HTTP:
// req.query  -> parâmetros da URL após o "?" (ex: /pets?name=rex&age=3) 
// req.body   -> dados enviados no corpo da requisição (POST/PUT) em JSON
// req.params -> parâmetros da URL (ex: /pets/:id onde :id é um parâmetro)

// Configura todas as rotas da aplicação
// O primeiro parâmetro '/' significa que todas as rotas começam na raiz
// O segundo parâmetro 'routers' contém todas as definições de rota
app.use('/', routers);

// Exporta a aplicação para ser usada em outros arquivos (como server.js)
export default app;