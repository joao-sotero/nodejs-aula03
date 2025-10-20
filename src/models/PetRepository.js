// Imports do Node.js para manipulação de arquivos e caminhos
import fs from 'fs/promises'; // File System com Promises (operações assíncronas)
import path from 'path'; // Manipulação de caminhos de arquivos
import { fileURLToPath } from 'url';

// Para resolver o caminho do arquivo no ES modules (padrão moderno do JavaScript)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const encoding = 'utf-8'; // Codificação de caracteres para leitura/escrita de arquivos

// Repository Pattern: classe responsável pelo acesso aos dados (neste caso, arquivo JSON)
class PetRepository {
    constructor() {
        // Define o caminho para o arquivo JSON que simula um banco de dados
        this.petsFilePath = path.join(__dirname, 'pets.json');
    }

    // CRUD = Create, Read, Update, Delete (operações básicas de um sistema)
    // Essas operações correspondem aos verbos HTTP: POST, GET, PUT, DELETE
    // CREATE - equivale ao verbo HTTP POST (criar novo recurso)
    async create(name, type, age) {
        try {
            const data = await this.read(); // Lê os dados atuais do arquivo

            const newPet = { id: data.nextId, name, type, age };
            data.pets.push(newPet); // Adiciona o novo pet ao array
            data.nextId++; // Incrementa o ID para o próximo pet

            // Salva os dados atualizados no arquivo JSON
            await fs.writeFile(this.petsFilePath, JSON.stringify(data, null, 2), { encoding });

            return newPet;
        } catch (err) {
            return 'Error creating pet';
        }
    }

    // READ - equivale ao verbo HTTP GET (buscar/consultar dados)
    async read() {
        const data = await fs.readFile(this.petsFilePath, { encoding }); // Lê o arquivo
        return JSON.parse(data); // Converte o JSON string em objeto JavaScript
    }

    // UPDATE - equivale ao verbo HTTP PUT (atualizar recurso existente)
    async update(id, name, type, age) {
        const data = await this.read();
        const petIndex = data.pets.findIndex((pet) => pet.id === id);

        if (petIndex === -1) {
            return null; // Pet não encontrado
        }

        if (name !== undefined) {
            data.pets[petIndex].name = name;
        }

        if (type !== undefined) {
            data.pets[petIndex].type = type;
        }

        if (age !== undefined) {
            data.pets[petIndex].age = age;
        }
        
        await fs.writeFile(this.petsFilePath, JSON.stringify(data, null, 2), { encoding });
        return data.pets[petIndex];
    }

    // DELETE - equivale ao verbo HTTP DELETE (remover recurso)
    async delete(id) {
        const data = await this.read();
        const petIndex = data.pets.findIndex((pet) => pet.id === id);

        if (petIndex === -1) {
            return null; // Pet não encontrado
        }

        const deletedPet = data.pets[petIndex]; // Guarda o pet que será deletado
        data.pets.splice(petIndex, 1); // Remove o pet do array
        await fs.writeFile(this.petsFilePath, JSON.stringify(data, null, 2), { encoding });

        return deletedPet; // Retorna o pet que foi deletado
    }
}

export default PetRepository;