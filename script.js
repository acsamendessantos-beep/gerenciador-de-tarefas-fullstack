// Antes:
// const API_URL = "http://localhost:3000/tarefas";

// Agora (use o seu link do Render):
const API_URL = "https://gerenciador-de-tarefas-fullstack.onrender.com/tarefas";

// 1. Carregar as tarefas do Banco de Dados ao abrir a página
window.onload = carregarTarefas;

async function carregarTarefas() {
    try {
        const resposta = await fetch(API_URL);
        const tarefas = await resposta.json();
        
        const listaUl = document.getElementById("listaTarefas");
        listaUl.innerHTML = ""; // Limpa a lista antes de desenhar

        tarefas.forEach(t => criarElementoTarefa(t));
    } catch (error) {
        console.error("Erro ao buscar tarefas:", error);
    }
}

async function adicionarTarefa() {
    const texto = document.getElementById("novaTarefa").value;
    const dia = document.getElementById("diaSemana").value;
    const hora = document.getElementById("horaTarefa").value;

    if (!texto) return alert("Digite o nome da tarefa!");

    const novaTarefa = { texto, dia, hora };

    try {
        // Envia a tarefa para o Servidor (POST)
        const resposta = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novaTarefa)
        });

        if (resposta.ok) {
            document.getElementById("novaTarefa").value = ""; // Limpa o campo
            carregarTarefas(); // Atualiza a lista na tela
        }
    } catch (error) {
        alert("Erro ao salvar no banco!");
    }
}

function criarElementoTarefa(t) {
    const lista = document.getElementById("listaTarefas");
    const li = document.createElement("li");

    li.innerHTML = `
        <div class="info-texto">
            <strong>${t.texto}</strong>
            <small>📅 ${t.dia} às ${t.hora}</small>
        </div>
        <div class="botoes">
            <button class="btn-edit" onclick="prepararEdicao('${t._id}', '${t.texto}', '${t.dia}', '${t.hora}')">✏️</button>
            <button class="btn-del" onclick="excluirTarefa('${t._id}')">🗑️</button>
        </div>
    `;
    lista.appendChild(li);
}

async function excluirTarefa(id) {
    if (!confirm("Deseja mesmo excluir?")) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        carregarTarefas(); // Recarrega a lista
    } catch (error) {
        alert("Erro ao excluir!");
    }
}

function prepararEdicao(id, texto, dia, hora) {
    // Coloca os dados de volta nos campos
    document.getElementById("novaTarefa").value = texto;
    document.getElementById("diaSemana").value = dia;
    document.getElementById("horaTarefa").value = hora;

    // Remove a antiga para salvar a nova (jeito mais simples de editar por enquanto)
    excluirTarefa(id);
}