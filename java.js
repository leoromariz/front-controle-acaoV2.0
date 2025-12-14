/* Scripts do Frontend
  Consome a API rodando em localhost:5000
*/

const API_URL = 'http://127.0.0.1:5000';

// --- 1. Rota GET (Listar) ---
async function carregarOperacoes() {
    try {
        const response = await fetch(`${API_URL}/operacoes`);
        const data = await response.json();
        
        const tabela = document.getElementById('tabela-operacoes').getElementsByTagName('tbody')[0];
        tabela.innerHTML = ''; // Limpa tabela

        data.operacoes.forEach(op => {
            let row = tabela.insertRow();
            row.innerHTML = `
                <td>${op.id}</td>
                <td>${op.sigla_acao}</td>
                <td>${op.tp_operacao}</td>
                <td>${op.quantidade}</td>
                <td>R$ ${op.valor.toFixed(2)}</td>
                <td>
                    <button class="btn-warning" onclick="abrirEdicao(${op.id}, '${op.sigla_acao}', ${op.quantidade}, ${op.valor})">✏️</button>
                    <button class="btn-danger" onclick="deletarOperacao(${op.id})">🗑️</button>
                </td>
            `;
        });
    } catch (error) {
        console.error('Erro ao listar:', error);
    }
}

// --- 2. Rota POST (Adicionar) ---
document.getElementById('form-adicionar').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const ticker = document.getElementById('new-ticker').value;
    const tipo = document.getElementById('new-tipo').value;
    const qtd = document.getElementById('new-qtd').value;
    const valor = document.getElementById('new-valor').value;

    const formData = new FormData();
    formData.append('sigla_acao', ticker);
    formData.append('tp_operacao', tipo);
    formData.append('quantidade', qtd);
    formData.append('valor', valor);

    // O fetch precisa enviar JSON, pois sua API espera JSON body no schema
    try {
        const response = await fetch(`${API_URL}/operacao`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sigla_acao: ticker,
                tp_operacao: tipo,
                quantidade: parseInt(qtd),
                valor: parseFloat(valor)
            })
        });

        if (response.ok) {
            alert('Operação salva!');
            carregarOperacoes(); // Atualiza a lista
        } else {
            alert('Erro ao salvar.');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
});

// --- 3. Rota DELETE (Remover) ---
async function deletarOperacao(id) {
    if (confirm('Tem certeza que deseja excluir?')) {
        try {
            // A rota delete espera id via query param: /operacao?id=X
            const response = await fetch(`${API_URL}/operacao?id=${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                carregarOperacoes();
            } else {
                alert('Erro ao deletar');
            }
        } catch (error) {
            console.error('Erro:', error);
        }
    }
}

// --- 4. Rota PUT (Atualizar) ---
async function salvarEdicao() {
    const id = document.getElementById('edit-id').value;
    const ticker = document.getElementById('edit-ticker').value;
    const qtd = document.getElementById('edit-qtd').value;
    const valor = document.getElementById('edit-valor').value;

    try {
        // A rota PUT espera query param ID e JSON body com dados novos
        const response = await fetch(`${API_URL}/operacao?id=${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                sigla_acao: ticker,
                quantidade: parseInt(qtd),
                valor: parseFloat(valor)
            })
        });

        if (response.ok) {
            alert('Atualizado com sucesso!');
            fecharModal();
            carregarOperacoes();
        } else {
            alert('Erro ao atualizar.');
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

// --- Extra: Rota da API Externa (Via Backend) ---
async function buscarCotacaoAtual() {
    const ticker = document.getElementById('new-ticker').value;
    if (!ticker) { alert('Digite um ticker primeiro'); return; }

    const preview = document.getElementById('cotacao-preview');
    preview.innerHTML = 'Buscando...';

    try {
        const response = await fetch(`${API_URL}/cotacao?ticker=${ticker}`);
        const data = await response.json();
        
        if (response.ok) {
            preview.innerHTML = `Preço Atual na Bolsa: <strong>R$ ${data.preco_atual}</strong> (${data.moeda})`;
            preview.style.color = '#4caf50';
        } else {
            preview.innerHTML = 'Não encontrado.';
            preview.style.color = 'orange';
        }
    } catch (error) {
        console.error('Erro:', error);
    }
}

// Funções do Modal
function abrirEdicao(id, ticker, qtd, valor) {
    document.getElementById('edit-id').value = id;
    document.getElementById('edit-ticker').value = ticker;
    document.getElementById('edit-qtd').value = qtd;
    document.getElementById('edit-valor').value = valor;
    document.getElementById('modal-edicao').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal-edicao').style.display = 'none';
}

// Carregar lista ao iniciar
carregarOperacoes();