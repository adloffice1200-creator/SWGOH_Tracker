// Localiza o botão e o campo de input
const loadButton = document.getElementById('load-data');
const allyCodeInput = document.getElementById('ally-code');
const trackerBody = document.getElementById('tracker-body');

// --- DADOS FICTÍCIOS (MANTIDOS APENAS PARA EXEMPLO DE ESTRUTURA) ---
// Na função processPlayerData(), transformaremos os dados reais da API
// em um formato parecido com este:
const sampleFarms = [
    // ... Seus dados de exemplo anteriores
];

// --- FUNÇÃO PRINCIPAL DE RENDERIZAÇÃO ---
// Recebe uma lista de farms já processados e preenche a tabela
function renderFarms(farms) {
    // Limpa o corpo da tabela antes de adicionar novos dados
    trackerBody.innerHTML = ''; 

    if (farms.length === 0) {
        trackerBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #ffe81f;">Nenhum objetivo de farm encontrado ou definido.</td></tr>';
        return;
    }

    farms.forEach(farm => {
        const row = trackerBody.insertRow();
        
        // 1. Personagem / Nave
        row.insertCell().textContent = farm.name;

        // 2. Requisito Mínimo
        row.insertCell().textContent = farm.required;

        // 3. Seu Progresso
        const progressCell = row.insertCell();
        progressCell.innerHTML = `
            ⭐: ${farm.progress.stars} / ${farm.maxProgress.stars}<br>
            🛠️: G${farm.progress.gear}<br>
            ✨: R${farm.progress.relic}
        `;

        // 4. % Concluído (com barra de progresso)
        const percentCell = row.insertCell();
        percentCell.innerHTML = `
            <div class="progress-bar-container">
                <div class="progress-bar" style="width: ${farm.completionStatus}%;">
                    ${farm.completionStatus}%
                </div>
            </div>
        `;

        // 5. Ação Sugerida
        row.insertCell().textContent = farm.action;
    });
}


// --- LÓGICA DE PROCESSAMENTO DE DADOS (CRUCIAL PARA O APRIMORAMENTO) ---
// ESTA FUNÇÃO É ONDE VOCÊ FARÁ O CÁLCULO REAL DO PROGRESSO!
function processPlayerData(playerData) {
    // Nesta fase, 'playerData' conterá todo o JSON recebido do swgoh.gg
    
    // ATENÇÃO: A lógica abaixo é uma SIMULAÇÃO
    // Você terá que analisar a estrutura real do JSON para extrair o progresso
    // de cada personagem (ex: swgoh.gg.roster[i].rarity)
    
    const playerName = playerData.name || 'Jogador';
    console.log(`Dados processados para: ${playerName}`);

    // EXTRATORES DE DADOS REAIS (O QUE VOCÊ VAI FAZER)
    // 1. Encontrar o personagem A (Ex: Jabba the Hutt) no array 'roster'.
    // 2. Verificar o status atual (estrelas, gear, relic).
    // 3. Comparar com o requisito mínimo.
    // 4. Calcular a porcentagem.

    // Apenas para mostrar que a comunicação deu certo, vamos retornar dados simulados:
    return [
        {
            name: `GL Luke (de ${playerName})`,
            required: "Requisitos de Evento (R7, R8)",
            progress: { stars: 7, gear: 13, relic: 7 }, 
            maxProgress: { stars: 7, gear: 13, relic: 8 }, 
            completionStatus: 90, 
            action: `Falta apenas R8 para um personagem de suporte.`
        },
        {
            name: `Profundity (de ${playerName})`,
            required: "Pilotos R8, R5, etc.",
            progress: { stars: 4, gear: 0, relic: 0 },
            maxProgress: { stars: 7, gear: 0, relic: 0 },
            completionStatus: 30, 
            action: `Falta completar as 3 estrelas restantes do evento.`
        }
    ];
}


// --- EVENTO DE CARREGAMENTO DE DADOS (CHAMADA API) ---
loadButton.addEventListener('click', async () => {
    const allyCode = allyCodeInput.value.replace(/-/g, '').trim();

    if (!allyCode || isNaN(allyCode)) {
        alert('Por favor, insira um Código de Aliado válido (somente números).');
        return;
    }

    // --- MUDANÇA CRUCIAL: Chama o seu servidor backend na porta 3000 ---
    const apiUrl = `/api/player/${allyCode}`;
    
    // 1. Mostrar status de carregamento
    trackerBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #ffe81f;">Carregando dados... Isso pode levar alguns segundos.</td></tr>';
    
    try {
        // 2. Fazer a chamada de rede para o SEU BACKEND
        const response = await fetch(apiUrl);

        // 3. Verificar se a resposta foi bem-sucedida
        if (!response.ok) {
             const errorData = await response.json();
             throw new Error(`Erro: ${errorData.error || 'Falha na comunicação com o servidor.'}`);
        }

        // 4. Converter a resposta para JSON
        const playerData = await response.json();
        
        // 5. Processar e renderizar os dados
        const processedFarms = processPlayerData(playerData);
        renderFarms(processedFarms);

    } catch (error) {
        console.error('Erro ao buscar ou processar dados:', error);
        trackerBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: red;">ERRO ao carregar dados. Verifique seu código de aliado e se o seu Node.js está rodando (http://localhost:3000). Detalhe: ${error.message}</td></tr>`;
    }
});


// Executa a renderização inicial (opcional: pode carregar os sampleFarms se desejar)
document.addEventListener('DOMContentLoaded', () => {
    // renderFarms(sampleFarms); // Descomente para ver dados de exemplo na inicialização
});