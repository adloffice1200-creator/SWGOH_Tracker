// Importa as bibliotecas necessárias
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para permitir requisições do frontend
app.use(cors());

// Serve os arquivos estáticos (HTML, CSS, JS) da pasta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Rota de API do Proxy
app.get('/api/player/:allyCode', async (req, res) => {
    // 1. Pega o código de aliado da URL da requisição
    const allyCode = req.params.allyCode;
    console.log(`Requisição recebida para o Código de Aliado: ${allyCode}`);

    // 2. Define o URL REAL para a API do SWGOH.GG
    // ATENÇÃO: Use o endpoint de API real do swgoh.gg que você encontrar ou uma solução conhecida.
    // ESTE É UM EXEMPLO GENÉRICO, PODE MUDAR COM O TEMPO!
    const SWGOH_API_URL = `https://swgoh.gg/api/player/${allyCode}/`;

    try {
        // 3. O servidor (backend) faz a requisição ao swgoh.gg
        const response = await fetch(SWGOH_API_URL);
        
        // 4. Verifica se a resposta foi boa
        if (!response.ok) {
            // Se o swgoh.gg retornar erro (ex: 404), repassa o erro
            return res.status(response.status).json({ 
                error: 'Falha ao buscar dados do swgoh.gg. Código inválido ou erro interno.',
                status: response.status 
            });
        }
        
        // 5. Envia o JSON recebido de volta para o seu frontend
        const playerData = await response.json();
        res.json(playerData);

    } catch (error) {
        console.error('Erro no proxy:', error);
        res.status(500).json({ error: 'Erro interno do servidor proxy.', details: error.message });
    }
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor proxy rodando em http://localhost:${PORT}`);
    console.log('Agora, acesse o site no navegador: http://localhost:3000');
});