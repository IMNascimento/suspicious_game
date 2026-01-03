// ==========================================
// DADOS PADRÃO DO JOGO
// ==========================================

const DEFAULT_THEMES = {
    locais: [
        // Lugares urbanos (20)
        'Praia', 'Escola', 'Hospital', 'Aeroporto', 'Shopping',
        'Academia', 'Cinema', 'Parque', 'Restaurante', 'Estádio',
        'Igreja', 'Museu', 'Biblioteca', 'Hotel', 'Fazenda',
        'Banco', 'Supermercado', 'Teatro', 'Universidade', 'Posto de Gasolina',
        // Lugares públicos (20)
        'Delegacia', 'Zoológico', 'Aquário', 'Boate', 'Spa',
        'Cassino', 'Escritório', 'Fábrica', 'Laboratório', 'Estação de Trem',
        'Rodoviária', 'Metrô', 'Terminal de Ônibus', 'Praça', 'Prefeitura',
        'Câmara Municipal', 'Fórum', 'Cartório', 'Correios', 'Lotérica',
        // Comércio (20)
        'Farmácia', 'Padaria', 'Loja de Roupas', 'Loja de Calçados', 'Livraria',
        'Papelaria', 'Pet Shop', 'Floricultura', 'Joalheria', 'Relojoaria',
        'Ótica', 'Salão de Beleza', 'Barbearia', 'Lavanderia', 'Mecânica',
        'Borracharia', 'Lava Jato', 'Açougue', 'Peixaria', 'Quitanda',
        // Saúde e bem-estar (15)
        'Clínica', 'Consultório', 'Pronto Socorro', 'UPA', 'Laboratório de Análises',
        'Dentista', 'Fisioterapia', 'Psicólogo', 'Nutricionista', 'Academia de Crossfit',
        'Yoga', 'Pilates', 'Massagem', 'Quiropraxia', 'Acupuntura',
        // Educação e cultura (15)
        'Creche', 'Colégio', 'Cursinho', 'Autoescola', 'Escola de Idiomas',
        'Conservatório', 'Escola de Dança', 'Escola de Música', 'Ateliê', 'Galeria de Arte',
        'Centro Cultural', 'Planetário', 'Observatório', 'Arquivo Público', 'Cinemateca',
        // Religião (10)
        'Capela', 'Catedral', 'Sinagoga', 'Mesquita', 'Templo',
        'Mosteiro', 'Convento', 'Centro Espírita', 'Terreiro', 'Santuário'
    ],
    itens: [
        // Eletrônicos (20)
        'Relógio', 'Celular', 'Tablet', 'Notebook', 'Fone de Ouvido',
        'Carregador', 'Pen Drive', 'Mouse', 'Teclado', 'Webcam',
        'Câmera Fotográfica', 'Controle Remoto', 'Televisão', 'Rádio', 'Caixa de Som',
        'Power Bank', 'HD Externo', 'Smartwatch', 'E-reader', 'Console de Videogame',
        // Acessórios pessoais (20)
        'Guarda-chuva', 'Óculos de Grau', 'Óculos de Sol', 'Boné', 'Chapéu',
        'Cachecol', 'Luvas', 'Cinto', 'Gravata', 'Lenço',
        'Mochila', 'Bolsa', 'Carteira', 'Necessaire', 'Mala de Viagem',
        'Pochete', 'Echarpe', 'Suspensório', 'Tiara', 'Presilha de Cabelo',
        // Papelaria e escritório (20)
        'Caderno', 'Caneta', 'Lápis', 'Borracha', 'Apontador',
        'Régua', 'Tesoura', 'Cola', 'Grampeador', 'Clipes',
        'Post-it', 'Marca-texto', 'Estojo', 'Agenda', 'Calculadora',
        'Corretivo', 'Carimbo', 'Fichário', 'Perfurador', 'Compasso',
        // Cozinha e alimentação (15)
        'Garrafa de Água', 'Copo', 'Prato', 'Garfo', 'Faca',
        'Colher', 'Panela', 'Frigideira', 'Chaleira', 'Liquidificador',
        'Tábua de Corte', 'Espremedor', 'Abridor de Lata', 'Saca-rolhas', 'Peneira',
        // Higiene e beleza (15)
        'Escova de Dente', 'Pasta de Dente', 'Fio Dental', 'Sabonete', 'Shampoo',
        'Condicionador', 'Toalha', 'Pente', 'Escova de Cabelo', 'Perfume',
        'Desodorante', 'Hidratante', 'Protetor Solar', 'Batom', 'Esmalte',
        // Casa e decoração (10)
        'Travesseiro', 'Cobertor', 'Lençol', 'Almofada', 'Cortina',
        'Tapete', 'Quadro', 'Vaso de Planta', 'Abajur', 'Espelho'
    ]
};

// ==========================================
// ESTADO GLOBAL DA APLICAÇÃO
// ==========================================

const state = {
    currentScreen: 'home',
    gameConfig: {
        numPlayers: 6,
        numSuspects: 2,
        themeSource: 'locais',
        themeSelection: 'random',
        selectedThemes: [],
        customThemes: []
    },
    gameSession: {
        theme: '',
        players: [], // { id, name, role: 'innocent' | 'suspect', eliminated: false }
        currentPlayerIndex: 0,
        startingPlayer: 0,
        eliminatedPlayers: []
    }
};

// ==========================================
// UTILITÁRIOS
// ==========================================

/**
 * Implementação do algoritmo Fisher-Yates para embaralhamento justo
 */
function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Seleciona um elemento aleatório de um array
 */
function pickRandom(array) {
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * Mostra uma tela e esconde todas as outras
 */
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    const screen = document.getElementById(`screen-${screenId}`);
    if (screen) {
        screen.classList.remove('hidden');
        state.currentScreen = screenId;
    }
    
    // Controla visibilidade do botão de ajuda
    const helpButton = document.getElementById('btn-help-float');
    // Mostrar botão em todas as telas exceto home
    if (screenId === 'home') {
        helpButton.classList.add('hidden');
    } else {
        helpButton.classList.remove('hidden');
    }
}

/**
 * Mostra um toast (notificação temporária)
 */
function showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toast-message');
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, duration);
}

/**
 * Mostra mensagem de erro em um elemento específico
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.remove('hidden');
    }
}

/**
 * Esconde mensagem de erro
 */
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.classList.add('hidden');
    }
}

// ==========================================
// MODAL
// ==========================================

function openModal() {
    document.getElementById('modal-instructions').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-instructions').classList.add('hidden');
    document.body.style.overflow = '';
}

// ==========================================
// CONFIGURAÇÃO DO JOGO
// ==========================================

/**
 * Atualiza a área de seleção manual de temas
 */
function updateManualSelection() {
    const selection = document.querySelector('input[name="theme-selection"]:checked').value;
    const manualArea = document.getElementById('manual-selection-area');
    const customArea = document.getElementById('custom-themes-area');
    
    // SEMPRE esconde tudo primeiro
    manualArea.classList.add('hidden');
    customArea.classList.add('hidden');
    
    // Mostra apenas o que for necessário
    if (selection === 'manual') {
        // Escolher da lista: mostra checkboxes + campo personalizado
        manualArea.classList.remove('hidden');
        customArea.classList.remove('hidden');
        renderThemeCheckboxes();
    } else if (selection === 'custom-only') {
        // Criar meus temas: mostra APENAS campo personalizado
        customArea.classList.remove('hidden');
    }
    // Se for 'random': não mostra nada (já escondeu tudo acima)
}

/**
 * Renderiza os checkboxes de temas baseado na fonte selecionada
 */
function renderThemeCheckboxes() {
    const source = document.querySelector('input[name="theme-source"]:checked').value;
    const container = document.getElementById('theme-checkboxes');
    
    let themes = [];
    if (source === 'locais') {
        themes = DEFAULT_THEMES.locais;
    } else if (source === 'itens') {
        themes = DEFAULT_THEMES.itens;
    } else {
        themes = [...DEFAULT_THEMES.locais, ...DEFAULT_THEMES.itens];
    }
    
    container.innerHTML = '';
    themes.forEach((theme, index) => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = theme;
        checkbox.id = `theme-${index}`;
        
        const span = document.createElement('span');
        span.textContent = theme;
        
        label.appendChild(checkbox);
        label.appendChild(span);
        container.appendChild(label);
    });
}

/**
 * Adiciona tema personalizado
 */
function addCustomTheme() {
    const input = document.getElementById('custom-theme-input');
    const theme = input.value.trim();
    
    if (!theme) {
        showToast('Digite um tema válido');
        return;
    }
    
    if (state.gameConfig.customThemes.includes(theme)) {
        showToast('Este tema já foi adicionado');
        return;
    }
    
    state.gameConfig.customThemes.push(theme);
    renderCustomThemes();
    input.value = '';
    input.focus();
}

/**
 * Remove tema personalizado
 */
function removeCustomTheme(theme) {
    state.gameConfig.customThemes = state.gameConfig.customThemes.filter(t => t !== theme);
    renderCustomThemes();
}

/**
 * Renderiza a lista de temas personalizados
 */
function renderCustomThemes() {
    const container = document.getElementById('custom-themes-list');
    
    if (state.gameConfig.customThemes.length === 0) {
        container.innerHTML = '<p class="empty-state">➕ Adicione pelo menos um tema usando o campo acima</p>';
        return;
    }
    
    container.innerHTML = '';
    state.gameConfig.customThemes.forEach(theme => {
        const chip = document.createElement('div');
        chip.className = 'chip';
        
        const text = document.createElement('span');
        text.textContent = theme;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'chip-remove';
        removeBtn.innerHTML = '×';
        removeBtn.setAttribute('aria-label', `Remover ${theme}`);
        removeBtn.onclick = () => removeCustomTheme(theme);
        
        chip.appendChild(text);
        chip.appendChild(removeBtn);
        container.appendChild(chip);
    });
}

/**
 * Valida e inicia a partida
 */
function startGame(event) {
    event.preventDefault();
    hideError('setup-error');
    
    // Coleta configurações
    const numPlayers = parseInt(document.getElementById('num-players').value);
    const numSuspects = parseInt(document.getElementById('num-suspects').value);
    const themeSource = document.querySelector('input[name="theme-source"]:checked').value;
    const themeSelection = document.querySelector('input[name="theme-selection"]:checked').value;
    
    // Validações
    if (numPlayers < 3 || numPlayers > 50) {
        showError('setup-error', 'Número de jogadores deve estar entre 3 e 50');
        return;
    }
    
    if (numSuspects < 1 || numSuspects >= numPlayers) {
        showError('setup-error', 'Número de suspeitos inválido');
        return;
    }
    
    // Monta o pool de temas
    let themePool = [];
    
    if (themeSelection === 'random') {
        // Usa lista padrão baseada na fonte
        if (themeSource === 'locais') {
            themePool = [...DEFAULT_THEMES.locais];
        } else if (themeSource === 'itens') {
            themePool = [...DEFAULT_THEMES.itens];
        } else {
            themePool = [...DEFAULT_THEMES.locais, ...DEFAULT_THEMES.itens];
        }
    } else if (themeSelection === 'manual') {
        // Pega temas selecionados + personalizados
        const checkboxes = document.querySelectorAll('#theme-checkboxes input[type="checkbox"]:checked');
        const selectedThemes = Array.from(checkboxes).map(cb => cb.value);
        themePool = [...selectedThemes, ...state.gameConfig.customThemes];
    } else if (themeSelection === 'custom-only') {
        // Apenas personalizados
        themePool = [...state.gameConfig.customThemes];
    }
    
    if (themePool.length === 0) {
        showError('setup-error', 'Selecione ou adicione pelo menos um tema');
        return;
    }
    
    // Salva configurações
    state.gameConfig = {
        numPlayers,
        numSuspects,
        themeSource,
        themeSelection,
        selectedThemes: themePool,
        customThemes: state.gameConfig.customThemes
    };
    
    // Inicializa a sessão de jogo
    initGameSession();
}

/**
 * Inicializa uma nova sessão de jogo
 */
function initGameSession() {
    const { numPlayers, numSuspects, selectedThemes } = state.gameConfig;
    
    // Sorteia o tema
    const theme = pickRandom(selectedThemes);
    
    // Cria array de índices e embaralha para selecionar suspeitos
    const playerIndices = Array.from({ length: numPlayers }, (_, i) => i);
    const shuffledIndices = shuffleArray(playerIndices);
    const suspectIndices = shuffledIndices.slice(0, numSuspects);
    
    // Cria os jogadores
    const players = [];
    for (let i = 0; i < numPlayers; i++) {
        const isSuspect = suspectIndices.includes(i);
        players.push({
            id: i + 1,
            name: `Jogador ${i + 1}`,
            role: isSuspect ? 'suspect' : 'innocent',
            theme: isSuspect ? null : theme,
            eliminated: false
        });
    }
    
    // Sorteia quem começa
    const startingPlayer = Math.floor(Math.random() * numPlayers);
    
    state.gameSession = {
        theme,
        players,
        currentPlayerIndex: 0,
        startingPlayer,
        eliminatedPlayers: []
    };
    
    // Vai para a tela de passagem
    showPassScreen();
}

// ==========================================
// REVELAÇÃO DE PAPÉIS
// ==========================================

/**
 * Mostra a tela de passagem para o próximo jogador
 */
function showPassScreen() {
    const { currentPlayerIndex, players } = state.gameSession;
    const player = players[currentPlayerIndex];
    
    document.getElementById('current-player-name').textContent = player.name;
    showScreen('pass');
}

/**
 * Revela o papel do jogador atual
 */
function revealRole() {
    const { currentPlayerIndex, players } = state.gameSession;
    const player = players[currentPlayerIndex];
    
    const revealCard = document.getElementById('reveal-card');
    const revealContent = document.getElementById('reveal-content');
    
    if (player.role === 'suspect') {
        revealCard.className = 'card reveal-card suspect';
        revealContent.innerHTML = `
            <div class="reveal-role">Você é o</div>
            <div class="reveal-theme">SUSPEITO</div>
            <div class="reveal-instruction">Tente descobrir o tema sem se revelar!</div>
        `;
    } else {
        revealCard.className = 'card reveal-card innocent';
        revealContent.innerHTML = `
            <div class="reveal-role">O tema é</div>
            <div class="reveal-theme">${player.theme}</div>
            <div class="reveal-instruction">Guarde em segredo!</div>
        `;
    }
    
    showScreen('reveal');
}

/**
 * Esconde a revelação e avança para o próximo jogador
 */
function hideReveal() {
    state.gameSession.currentPlayerIndex++;
    
    const { currentPlayerIndex, players } = state.gameSession;
    
    if (currentPlayerIndex < players.length) {
        // Ainda há jogadores para revelar
        showPassScreen();
    } else {
        // Todos revelaram, mostra quem começa
        showStartPlayer();
    }
}

/**
 * Mostra a tela de quem começa o jogo
 */
function showStartPlayer() {
    const { startingPlayer, players } = state.gameSession;
    const startPlayer = players[startingPlayer];
    
    document.getElementById('starting-player-number').textContent = startPlayer.id;
    document.getElementById('starting-player-name').textContent = startPlayer.name;
    showScreen('start-player');
}

// ==========================================
// RODADA E VOTAÇÃO
// ==========================================

/**
 * Mostra a tela de rodada
 */
function showRoundScreen() {
    const { players, eliminatedPlayers } = state.gameSession;
    const { numPlayers, numSuspects } = state.gameConfig;
    
    const activePlayers = players.filter(p => !p.eliminated).length;
    
    document.getElementById('total-players').textContent = numPlayers;
    document.getElementById('total-suspects').textContent = numSuspects;
    document.getElementById('active-players').textContent = activePlayers;
    
    // Renderiza eliminados
    const eliminatedList = document.getElementById('eliminated-list');
    if (eliminatedPlayers.length === 0) {
        eliminatedList.innerHTML = '<p class="empty-state">Nenhum jogador eliminado ainda</p>';
    } else {
        eliminatedList.innerHTML = '';
        eliminatedPlayers.forEach(player => {
            const div = document.createElement('div');
            div.className = 'eliminated-player';
            div.textContent = `${player.name} (${player.role === 'suspect' ? 'Suspeito' : 'Inocente'})`;
            eliminatedList.appendChild(div);
        });
    }
    
    showScreen('round');
}

/**
 * Mostra a tela de votação
 */
function showVoteScreen() {
    const { players } = state.gameSession;
    const activePlayers = players.filter(p => !p.eliminated);
    
    const playersList = document.getElementById('players-list');
    playersList.innerHTML = '';
    
    activePlayers.forEach(player => {
        const label = document.createElement('label');
        label.className = 'player-vote-option';
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'vote';
        radio.value = player.id;
        
        const span = document.createElement('span');
        span.textContent = player.name;
        
        label.appendChild(radio);
        label.appendChild(span);
        
        label.addEventListener('click', () => {
            document.querySelectorAll('.player-vote-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            label.classList.add('selected');
        });
        
        playersList.appendChild(label);
    });
    
    hideError('vote-error');
    showScreen('vote');
}

/**
 * Confirma a acusação
 */
function confirmVote(event) {
    event.preventDefault();
    hideError('vote-error');
    
    const selected = document.querySelector('input[name="vote"]:checked');
    
    if (!selected) {
        showError('vote-error', 'Selecione um jogador para acusar!');
        return;
    }
    
    const accusedId = parseInt(selected.value);
    const { players } = state.gameSession;
    const accused = players.find(p => p.id === accusedId);
    
    if (accused.role === 'suspect') {
        // Acertaram um suspeito! Marcar como eliminado
        accused.eliminated = true;
        state.gameSession.eliminatedPlayers.push(accused);
        
        // Verificar se ainda há suspeitos ativos
        const remainingSuspects = players.filter(p => p.role === 'suspect' && !p.eliminated);
        
        if (remainingSuspects.length === 0) {
            // Todos os suspeitos foram eliminados - VITÓRIA DOS INOCENTES
            showEndScreen(true, accused, true);
        } else {
            // Ainda há suspeitos - continua o jogo
            showEndScreen(true, accused, false);
        }
    } else {
        // Erraram! Jogador inocente eliminado
        accused.eliminated = true;
        state.gameSession.eliminatedPlayers.push(accused);
        showEndScreen(false, accused, false);
    }
}

// ==========================================
// FIM DE JOGO
// ==========================================

/**
 * Mostra a tela de resultado
 */
function showEndScreen(wasSuspect, accusedPlayer, allSuspectsEliminated) {
    const resultCard = document.getElementById('result-card');
    const resultContent = document.getElementById('result-content');
    const endTitle = document.getElementById('end-title');
    
    if (wasSuspect && allSuspectsEliminated) {
        // Todos os suspeitos foram eliminados - VITÓRIA TOTAL
        const { players } = state.gameSession;
        const allSuspects = players.filter(p => p.role === 'suspect');
        
        resultCard.className = 'card result-card victory';
        endTitle.textContent = '🎉 Vitória dos Inocentes!';
        resultContent.innerHTML = `
            <div class="result-icon">✅</div>
            <div class="result-title">Parabéns!</div>
            <div class="result-description">
                Todos os ${allSuspects.length} ${allSuspects.length === 1 ? 'suspeito foi eliminado' : 'suspeitos foram eliminados'}!<br><br>
                <strong>Suspeitos eliminados:</strong><br>
                ${allSuspects.map(s => s.name).join(', ')}<br><br>
                O tema era: <strong>${state.gameSession.theme}</strong>
            </div>
        `;
    } else if (wasSuspect && !allSuspectsEliminated) {
        // Acertaram UM suspeito mas ainda há mais
        const { players } = state.gameSession;
        const remainingSuspects = players.filter(p => p.role === 'suspect' && !p.eliminated);
        
        resultCard.className = 'card result-card eliminated';
        endTitle.textContent = '✅ Suspeito Eliminado';
        resultContent.innerHTML = `
            <div class="result-icon">🎯</div>
            <div class="result-title">Acertaram!</div>
            <div class="result-description">
                ${accusedPlayer.name} era suspeito e foi eliminado.<br><br>
                ⚠️ <strong>Mas atenção:</strong><br>
                Ainda ${remainingSuspects.length === 1 ? 'há 1 suspeito ativo' : `há ${remainingSuspects.length} suspeitos ativos`}!<br><br>
                O jogo continua...
            </div>
        `;
        
        // Adiciona botão para continuar
        const continueBtn = document.createElement('button');
        continueBtn.className = 'btn btn-primary btn-large';
        continueBtn.textContent = 'Continuar partida';
        continueBtn.style.marginTop = 'var(--spacing-md)';
        continueBtn.onclick = () => showRoundScreen();
        resultContent.appendChild(continueBtn);
    } else {
        // Eliminaram um inocente
        resultCard.className = 'card result-card eliminated';
        endTitle.textContent = '❌ Jogador Eliminado';
        resultContent.innerHTML = `
            <div class="result-icon">⚠️</div>
            <div class="result-title">Errado!</div>
            <div class="result-description">
                ${accusedPlayer.name} era inocente e foi eliminado.
            </div>
        `;
        
        // Adiciona botão para continuar
        const continueBtn = document.createElement('button');
        continueBtn.className = 'btn btn-primary btn-large';
        continueBtn.textContent = 'Continuar partida';
        continueBtn.style.marginTop = 'var(--spacing-md)';
        continueBtn.onclick = () => showRoundScreen();
        resultContent.appendChild(continueBtn);
    }
    
    showScreen('end');
}

// ==========================================
// NAVEGAÇÃO
// ==========================================

function goToSetup() {
    showScreen('setup');
    // Força atualização da seleção ao entrar na tela
    updateManualSelection();
}

function goToHome() {
    // Reseta o estado
    state.gameConfig.customThemes = [];
    state.gameSession = {
        theme: '',
        players: [],
        currentPlayerIndex: 0,
        startingPlayer: 0,
        eliminatedPlayers: []
    };
    showScreen('home');
}

function newGame() {
    // Volta para setup mantendo temas personalizados
    // mas reseta o radio para 'random'
    const randomRadio = document.querySelector('input[name="theme-selection"][value="random"]');
    if (randomRadio) {
        randomRadio.checked = true;
    }
    showScreen('setup');
    updateManualSelection();
}

// ==========================================
// EVENT LISTENERS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Tela inicial
    document.getElementById('btn-play').addEventListener('click', goToSetup);
    document.getElementById('btn-how-to-play').addEventListener('click', openModal);
    
    // Botão flutuante de ajuda
    document.getElementById('btn-help-float').addEventListener('click', openModal);
    
    // Modal
    document.getElementById('btn-close-modal').addEventListener('click', closeModal);
    document.getElementById('btn-close-modal-2').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', closeModal);
    
    // Configuração
    document.getElementById('setup-form').addEventListener('submit', startGame);
    document.getElementById('btn-back-home').addEventListener('click', goToHome);
    
    // Monitora mudanças nas opções de seleção de tema
    document.querySelectorAll('input[name="theme-selection"]').forEach(radio => {
        radio.addEventListener('change', () => {
            updateManualSelection();
        });
    });
    
    // Monitora mudanças na fonte de temas (para atualizar checkboxes)
    document.querySelectorAll('input[name="theme-source"]').forEach(radio => {
        radio.addEventListener('change', () => {
            const selection = document.querySelector('input[name="theme-selection"]:checked').value;
            if (selection === 'manual') {
                renderThemeCheckboxes();
            }
        });
    });
    
    // Validação dinâmica de suspeitos
    document.getElementById('num-players').addEventListener('input', (e) => {
        const numPlayers = parseInt(e.target.value);
        const suspectsInput = document.getElementById('num-suspects');
        const currentSuspects = parseInt(suspectsInput.value);
        
        if (numPlayers && currentSuspects >= numPlayers) {
            suspectsInput.value = Math.max(1, numPlayers - 1);
        }
        
        suspectsInput.max = numPlayers - 1;
        document.getElementById('suspects-hint').textContent = `Mínimo 1, máximo ${numPlayers - 1}`;
    });
    
    // Adicionar tema personalizado
    document.getElementById('btn-add-custom').addEventListener('click', addCustomTheme);
    document.getElementById('custom-theme-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addCustomTheme();
        }
    });
    
    // Revelação
    document.getElementById('btn-reveal').addEventListener('click', revealRole);
    document.getElementById('btn-hide-reveal').addEventListener('click', hideReveal);
    
    // Início da rodada
    document.getElementById('btn-start-round').addEventListener('click', showRoundScreen);
    
    // Votação
    document.getElementById('btn-start-vote').addEventListener('click', showVoteScreen);
    document.getElementById('btn-back-round').addEventListener('click', showRoundScreen);
    document.getElementById('vote-form').addEventListener('submit', confirmVote);
    
    // Fim de jogo
    document.getElementById('btn-new-game').addEventListener('click', newGame);
    document.getElementById('btn-home').addEventListener('click', goToHome);
    
    // Inicia na tela home
    showScreen('home');
});
