// 1️⃣ Imports
const express = require('express');
const animalRoutes = require('./routes/animalRoutes');
const cors = require('cors');

// 2️⃣ Configurações iniciais
const app = express();
const PORT = 3000;

// libera CORS
app.use(cors()); 

// 3️⃣ Middlewares
app.use(express.json());

// 4️⃣ Rotas
app.use('/animals', animalRoutes);

// Rota de teste (opcional)
app.get('/', (req, res) => {
  res.send('Zou backend rodando!');
});

// 5️⃣ Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor do Zou rodando na porta ${PORT}`);
});


