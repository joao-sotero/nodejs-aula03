# 🐳 Como usar Docker neste projeto

## 🚀 Comandos básicos

### **Subir a aplicação**
```bash
docker-compose up --build
```

### **Rodar em background**
```bash
docker-compose up -d --build
```

### **Parar os containers**
```bash
docker-compose down
```

### **Ver logs**
```bash
docker-compose logs -f petshop-api
```

## 📋 O que o Docker faz aqui

- **Containeriza** a aplicação Node.js
- **Sincroniza** o código (`./src`) para desenvolvimento
- **Persiste** os dados dos pets em volume
- **Expõe** a porta 3000

## 🔧 Acesso

Depois de rodar `docker-compose up`:
- API: http://localhost:3000
- Mesmos endpoints da aula

## 💡 Dicas

- **Primeira vez**: Use `--build` para construir a imagem
- **Desenvolvimento**: Alterações no código são refletidas automaticamente
- **Dados**: Os pets ficam salvos no volume `pet_data`