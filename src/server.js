// Importa a aplicação Express configurada do arquivo app.js
import express from './app.js';

// Pega a porta do servidor a partir das variáveis de ambiente
// As variáveis de ambiente são definidas no arquivo .env ou pelo sistema operacional
const port = process.env.PORT;

// CONCEITOS IMPORTANTES SOBRE TRATAMENTO DE ERROS NO NODE.JS:
// uncaughtException => Exceções síncronas que não foram tratadas com try/catch
// unhandledRejection => Promises rejeitadas que não foram tratadas com .catch() ou try/catch
// SIGTERM => Sinal do sistema operacional pedindo para encerrar o processo de forma elegante

// Exemplos de como capturar esses eventos (comentados para esta aula):
// process.on('unhandledRejection', (reason, promise) => {
//     console.log('Promise rejeitada não tratada:', reason);
//     // Aqui você poderia fazer log do erro e encerrar o processo
// });

// process.on('SIGTERM', () => {
//     console.log('Recebido o sinal SIGTERM. Encerrando o servidor HTTP de forma elegante.');
//     // Aqui você poderia fechar conexões de banco, finalizar operações, etc.
// });

// Inicia o servidor HTTP na porta especificada
// O método listen() faz o servidor "escutar" por requisições HTTP
express.listen(port, () => {
    console.log(`Servidor HTTP rodando na porta ${port}`)
    console.log(`Acesse: http://localhost:${port}`)
    console.log('Pressione Ctrl+C para parar o servidor')
})