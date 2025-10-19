/**
 * Script Interativo para o Laboratório de Código (V6.0 - Correção de Tags e Layout)
 * Objetivo: Corrigir a exibição das tags e garantir a estabilidade do layout e coerência dos exercícios.
 */

// --- 1. SELEÇÃO DE ELEMENTOS GERAIS ---
const modal = document.getElementById('modal-instrucao');
const fecharModal = document.getElementById('fechar-modal');
const botoesLinguagem = document.querySelectorAll('.botao-linguagem');
const botaoConcluido = document.getElementById('botao-concluido');
const botaoReset = document.getElementById('botao-reset');
const mensagemAutocheck = document.getElementById('mensagem-autocheck');

// Chave de rastreamento de progresso e variável para o autocheck
const progresso = {};
const progressoKey = 'lp_progresso_aula_v6';
let intervaloAutocheck = null; 

// --- 2. BANCO DE EXERCÍCIOS EXPANDIDA E REVISADA ---
// As instruções agora usam aspas duplas (") e o JS insere como texto puro.
const bancoDeExercicios = {
    // --- HTML (index.html) - Tags em aspas duplas, valor_alvo para verificação de texto/estrutura. ---
    'H_CAB_1': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, localize a tag **"<h1>"** do título principal e mude-a para **"<h2>"** e feche com **"</h2>"**. Salve e veja a mudança no tamanho.', elementoID: 'item-titulo-principal', verificacao: 'tagName', valor_alvo: 'H2' },
    'H_NAV_1': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, localize o item do link "Início" e mude o texto interno para **"COMEÇAR"**.', elementoID: 'item-menu-inicio', verificacao: 'textContent', valor_alvo: 'COMEÇAR' },
    'H_NAV_2': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, no link "Recursos", adicione o atributo **target="_blank"** à tag **"<a>"** para abrir em nova aba.', elementoID: 'item-menu-recursos', verificacao: 'target', valor_alvo: '_blank' },
    'H_PAR_1': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, dentro da tag **"<p>"** desta seção, envolva a palavra **"interativo"** com a tag **"<strong>"** para dar ênfase.', elementoID: 'item-paragrafo-apresentacao', verificacao: 'innerHTML', valor_alvo: '<strong>interativo</strong>' },
    'H_CARD_1': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, no Cartão HTML, mude o texto **"Estrutura e Esqueleto"** para **"A BASE DE TUDO"**.', elementoID: 'card-html', verificacao: 'textContent', valor_alvo: 'A BASE DE TUDO' },
    'H_CARD_2': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, no Cartão CSS, troque o texto **"Visual e Estilização"** por **"O LADO BONITO"**.', elementoID: 'card-css', verificacao: 'textContent', valor_alvo: 'O LADO BONITO' },
    'H_CARD_3': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, no cartão JS, encontre a tag **"<p>"** e adicione a tag **"<br>"** antes de "Lógica".', elementoID: 'card-js', verificacao: 'innerHTML', valor_alvo: '<br>' },
    'H_ROD_1': { linguagem: 'HTML', arquivo: 'index.html', instrucao: 'No arquivo **"index.html"**, dentro do Rodapé, mude o ano **"2025"** para o ano de **"2050"**.', elementoID: 'item-copyright', verificacao: 'textContent', valor_alvo: '2050' },

    // --- CSS (estilos.css) - Verificação por estilo computado ---
    'C_CAB_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, mude o `font-weight` do título principal (`.titulo-principal`) para **`300`** para deixá-lo mais fino.', elementoID: 'item-titulo-principal', verificacao: 'fontWeight', valor_alvo: '300' },
    'C_NAV_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, mude a cor do link do menu (`.item-menu a`) para **`#f7df1e`** (Amarelo JS).', elementoID: 'item-menu-inicio', verificacao: 'color', valor_alvo: '#f7df1e' },
    'C_SEC_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, altere a cor do título da seção (`.titulo-secao`) para **`#FF5733`** (Laranja forte).', elementoID: 'item-titulo-apresentacao', verificacao: 'color', valor_alvo: '#ff5733' },
    'C_PAR_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, aumente a distância entre as linhas do parágrafo (`.paragrafo-secao`) mudando o `line-height` para **`2.5`**.', elementoID: 'item-paragrafo-apresentacao', verificacao: 'lineHeight', valor_alvo: '2.5' },
    'C_CARD_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, para o Cartão HTML (`#card-html`), adicione uma `border` de **`3px solid #e34c26`** (Cor HTML).', elementoID: 'card-html', verificacao: 'borderLeftColor', valor_alvo: '#e34c26' },
    'C_CARD_2': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, para o Cartão CSS, adicione uma sombra intensa (`box-shadow`) com valor **`0 0 20px rgba(38, 77, 228, 0.4)`**.', elementoID: 'card-css', verificacao: 'boxShadow', valor_alvo_min: '20px' }, 
    'C_CARD_3': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, mude a cor de fundo (`background-color`) do Cartão JS para **`#fffbe6`** (Amarelo bem claro).', elementoID: 'card-js', verificacao: 'backgroundColor', valor_alvo: '#fffbe6' },
    'C_ROD_1': { linguagem: 'CSS', arquivo: 'estilos.css', instrucao: 'No arquivo **"estilos.css"**, para o texto do rodapé (`.rodape p`), use `font-style: italic;` para deixá-lo **itálico**.', elementoID: 'item-copyright', verificacao: 'fontStyle', valor_alvo: 'italic' },
    
    // --- JAVASCRIPT (script.js) - Verificação por Ação Imediata ---
    'J_PAR_1': { linguagem: 'JavaScript', arquivo: 'script.js', instrucao: 'Crie uma função JS que encontre este parágrafo e mude o texto para **"JS ATIVADO COM SUCESSO!"**.', elementoID: 'item-paragrafo-apresentacao' },
    'J_CARD_1': { linguagem: 'JavaScript', arquivo: 'script.js', instrucao: 'Crie uma função JS que mude a cor do título **HTML** no cartão para **`#0000ff`** (azul) ao ser acionada.', elementoID: 'card-html' },
    'J_CARD_2': { linguagem: 'JavaScript', arquivo: 'script.js', instrucao: 'Crie uma função JS que exiba um **alerta** simples dizendo **"O Cartão CSS foi clicado!"**.', elementoID: 'card-css' },
    'J_CARD_3': { linguagem: 'JavaScript', arquivo: 'script.js', instrucao: 'Crie uma função JS que adicione uma **borda** vermelha (`3px solid red`) ao cartão inteiro do JS ao ser acionada.', elementoID: 'card-js' },
    'J_ROD_1': { linguagem: 'JavaScript', arquivo: 'script.js', instrucao: 'Crie uma função JS que **esconda** (usando `style.display = "none"`) o texto de copyright do rodapé.', elementoID: 'item-copyright' },
};

// --- 3. FUNÇÕES DE AUTOCLASS E PROGRESSO ---

function rgbParaHex(rgb) {
    if (rgb.startsWith('#')) return rgb.toLowerCase();
    const parts = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/);
    if (!parts) return rgb;
    const hex = (num) => parseInt(num).toString(16).padStart(2, '0');
    return `#${hex(parts[1])}${hex(parts[2])}${hex(parts[3])}`.toLowerCase();
}

/**
 * Verifica se a condição do exercício HTML/CSS foi atingida.
 */
function verificarProgressoHTMLCSS(codigoExercicio) {
    const exercicio = bancoDeExercicios[codigoExercicio];
    const elementoAlvo = document.getElementById(exercicio.elementoID);
    
    if (!elementoAlvo) return false;

    // Obtém o elemento mais específico para a verificação (ex: a tag <a> dentro do item-menu)
    let elementoEspecifico = elementoAlvo;
    if (exercicio.elementoID.includes('item-menu')) {
        elementoEspecifico = elementoAlvo.querySelector('a');
    } else if (exercicio.elementoID === 'item-titulo-principal') {
        elementoEspecifico = elementoAlvo.querySelector('.titulo-principal');
    }

    let valorAtual;
    const style = window.getComputedStyle(elementoEspecifico);

    if (exercicio.verificacao === 'textContent') {
        valorAtual = elementoEspecifico.textContent.trim();
        return valorAtual.includes(exercicio.valor_alvo); 
        
    } else if (exercicio.verificacao === 'innerHTML') {
        // Para verificar se uma tag foi adicionada, como <strong> ou <br>
        return elementoEspecifico.innerHTML.includes(exercicio.valor_alvo);
        
    } else if (exercicio.verificacao === 'tagName') {
        // Para verificar a mudança de tag (H1 para H2)
        // Usamos querySelector do elemento pai e verificamos a tag do primeiro filho
        return elementoEspecifico.querySelector('*').tagName === exercicio.valor_alvo;

    } else if (exercicio.verificacao === 'target') {
        // Verifica a adição de atributo target
        return elementoEspecifico.getAttribute('target') === exercicio.valor_alvo;

    } else if (['color', 'backgroundColor', 'borderLeftColor'].includes(exercicio.verificacao)) {
        // Verificação de cores
        valorAtual = style[exercicio.verificacao];
        const hexAtual = rgbParaHex(valorAtual);
        const hexAlvo = rgbParaHex(exercicio.valor_alvo);
        return hexAtual === hexAlvo;

    } else if (exercicio.verificacao === 'fontStyle') {
        // Verificação de estilo de fonte
        return style[exercicio.verificacao] === exercicio.valor_alvo;
        
    } else if (exercicio.verificacao === 'lineHeight') {
        // Verificação de line-height (com conversão para float)
        const lineHeight = parseFloat(style.lineHeight);
        const fontSize = parseFloat(style.fontSize);
        return (lineHeight / fontSize).toFixed(1) === parseFloat(exercicio.valor_alvo).toFixed(1);

    } else if (exercicio.verificacao === 'fontWeight') {
        return style[exercicio.verificacao] === exercicio.valor_alvo;

    } else if (exercicio.verificacao === 'boxShadow') {
        return style.boxShadow.includes(exercicio.valor_alvo_min);
    }

    return false;
}

/**
 * Inicia o loop de verificação automática.
 */
function iniciarAutocheck(codigoExercicio, elementoPaiItem) {
    if (intervaloAutocheck) clearInterval(intervaloAutocheck); 

    mensagemAutocheck.classList.remove('mensagem-autocheck-oculta', 'mensagem-autocheck-sucesso');
    mensagemAutocheck.classList.add('mensagem-autocheck-alerta');
    mensagemAutocheck.textContent = "Aguardando sua alteração no código... (Salve e Recarregue)";
    
    // Função de verificação
    const checkLoop = () => {
        if (verificarProgressoHTMLCSS(codigoExercicio)) {
            // Sucesso!
            clearInterval(intervaloAutocheck);
            marcarComoConcluido(elementoPaiItem, codigoExercicio);
            
            mensagemAutocheck.textContent = "✅ CONCLUÍDO! Sua alteração foi detectada!";
            mensagemAutocheck.classList.remove('mensagem-autocheck-alerta');
            mensagemAutocheck.classList.add('mensagem-autocheck-sucesso');
            
            setTimeout(() => modal.close(), 2000);
        }
    };
    
    // Inicia a verificação a cada 1.5 segundos
    intervaloAutocheck = setInterval(checkLoop, 1500);
}


function carregarProgresso() {
    const salvo = localStorage.getItem(progressoKey);
    if (salvo) { Object.assign(progresso, JSON.parse(salvo)); }
    
    const elementosAula = document.querySelectorAll('.elemento-aula-item, .cartao');
    elementosAula.forEach(elemento => {
        if (elemento.id && progresso[elemento.id]) {
            elemento.classList.add('concluido');
        }
    });
}

function marcarComoConcluido(elementoItem, codigoExercicio) {
    if (elementoItem && elementoItem.id) {
        elementoItem.classList.add('concluido');
        progresso[elementoItem.id] = true; 
        localStorage.setItem(progressoKey, JSON.stringify(progresso));
    }
}

function carregarExercicioNoModal(codigoExercicio, elementoPaiItem) {
    const exercicio = bancoDeExercicios[codigoExercicio];

    if (!exercicio) return;

    modal.dataset.elementoPaiId = elementoPaiItem.id;
    modal.dataset.exercicioKey = codigoExercicio; 
    
    document.getElementById('modal-titulo').textContent = `Desafio: ${exercicio.linguagem} - ${codigoExercicio}`;
    
    // --- CORREÇÃO AQUI: Inserir a instrução como texto puro ---
    // Cria um elemento temporário para carregar o texto e garantir que o innerHTML seja processado como texto e não como HTML
    const instrucaoTexto = document.createElement('div');
    instrucaoTexto.textContent = exercicio.instrucao;
    document.getElementById('modal-instrucao-texto').innerHTML = instrucaoTexto.innerHTML; // Usar innerHTML após textContent garante a segurança

    document.getElementById('modal-arquivo').textContent = exercicio.arquivo;

    const labelLinguagem = document.getElementById('modal-linguagem-label');
    labelLinguagem.textContent = exercicio.linguagem;
    labelLinguagem.className = `label-${exercicio.linguagem.toLowerCase()}`;
    
    // --- Lógica de Exibição de Botão e Autocheck ---
    if (exercicio.linguagem === 'JavaScript') {
        botaoConcluido.classList.remove('botao-concluido-oculto');
        mensagemAutocheck.classList.add('mensagem-autocheck-oculta');
        if (intervaloAutocheck) clearInterval(intervaloAutocheck); 

    } else { // HTML ou CSS
        botaoConcluido.classList.add('botao-concluido-oculto');
        if (!progresso[elementoPaiItem.id]) { // Inicia a verificação somente se não estiver concluído
            iniciarAutocheck(codigoExercicio, elementoPaiItem);
        } else {
            // Se já estiver concluído
            mensagemAutocheck.classList.remove('mensagem-autocheck-oculta', 'mensagem-autocheck-alerta');
            mensagemAutocheck.classList.add('mensagem-autocheck-sucesso');
            mensagemAutocheck.textContent = "✅ Tarefa já concluída!";
        }
    }

    modal.showModal(); 
}

function resetarProgresso() {
    if (confirm("Tem certeza que deseja apagar TODO o seu progresso? Esta ação não pode ser desfeita.")) {
        localStorage.removeItem(progressoKey);
        window.location.reload(); 
    }
}

// --- 5. LÓGICA DE EVENTOS E JS ---

botoesLinguagem.forEach(botao => {
    botao.addEventListener('click', (evento) => {
        const codigoExercicio = evento.currentTarget.dataset.exercicio;
        const elementoPaiItem = evento.currentTarget.closest('.elemento-aula-item') || evento.currentTarget.closest('.cartao');
        
        if (elementoPaiItem && elementoPaiItem.id) {
            carregarExercicioNoModal(codigoExercicio, elementoPaiItem);
        }
    });
});

botaoConcluido.addEventListener('click', () => {
    const codigoExercicio = modal.dataset.exercicioKey;
    const elementoId = modal.dataset.elementoPaiId;
    const elementoItem = document.getElementById(elementoId);

    // Executa a ação JS (que será o check para o JS)
    if (bancoDeExercicios[codigoExercicio].linguagem === 'JavaScript') {
        executarAcaoJs(codigoExercicio);
        marcarComoConcluido(elementoItem, codigoExercicio);
        modal.close();
    }
});

botaoReset.addEventListener('click', resetarProgresso);

fecharModal.addEventListener('click', () => {
    if (intervaloAutocheck) clearInterval(intervaloAutocheck);
    modal.close();
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        if (intervaloAutocheck) clearInterval(intervaloAutocheck);
        modal.close();
    }
});

function executarAcaoJs(codigoExercicio) {
    const exercicio = bancoDeExercicios[codigoExercicio];
    const elementoAlvo = document.getElementById(exercicio.elementoID); 
    if (!elementoAlvo) return;

    // Lógica para o professor demonstrar a solução de JS
    switch (codigoExercicio) {
        case 'J_PAR_1':
            elementoAlvo.querySelector('p').textContent = "JS ATIVADO COM SUCESSO!";
            break;
        case 'J_CARD_1':
            elementoAlvo.querySelector('h3').style.color = "#0000ff";
            break;
        case 'J_CARD_2':
            alert("O Cartão CSS foi clicado!");
            break;
        case 'J_CARD_3':
            elementoAlvo.style.border = "3px solid red";
            break;
        case 'J_ROD_1':
            elementoAlvo.querySelector('p').style.display = 'none';
            break;
    }
    console.log(`Exercício JS ${codigoExercicio} executado na página!`);
}

// --- INICIALIZAÇÃO ---
document.addEventListener('DOMContentLoaded', carregarProgresso);
console.log("Laboratório Interativo V6.0 (Autocheck) Carregado.");