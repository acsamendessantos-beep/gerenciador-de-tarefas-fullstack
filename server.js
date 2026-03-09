// 1. IMPORTAÇÃO DAS FERRAMENTAS (O que estava faltando!)
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// 2. CONFIGURAÇÕES (O "Garçom" precisa entender JSON e ter permissão)
app.use(express.json());
app.use(cors());

// 3. CONEXÃO COM O BANCO (Coloque o SEU link e a SUA senha aqui)
// Exemplo: "mongodb+srv://minha_agenda:Senha123@acsa.xxxx.mongodb.net/meuBanco?..."
const uri = "mongodb+srv://minha_agenda:Acsa.5931@acsa.ingh5l2.mongodb.net/agendaDB?retryWrites=true&w=majority&appName=Acsa";

mongoose.connect(uri)
    .then(() => console.log("✅ Conectado ao MongoDB Atlas com sucesso!"))
    .catch(err => console.error("❌ Erro ao conectar no MongoDB:", err));

// 4. MODELO (Como o "post-it" será salvo no banco)
const TarefaSchema = new mongoose.Schema({
    texto: String,
    dia: String,
    hora: String,
    concluida: { type: Boolean, default: false }
});

const Tarefa = mongoose.model('Tarefa', TarefaSchema);

// 5. ROTAS (Os caminhos que o Front-end vai usar)

// Rota para BUSCAR todas as tarefas
app.get('/tarefas', async (req, res) => {
    try {
        const tarefas = await Tarefa.find();
        res.json(tarefas);
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao buscar tarefas" });
    }
});

// Rota para ADICIONAR uma nova tarefa
app.post('/tarefas', async (req, res) => {
    try {
        const novaTarefa = new Tarefa(req.body);
        await novaTarefa.save();
        res.json(novaTarefa);
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao salvar tarefa" });
    }
});

// Rota para EXCLUIR uma tarefa pelo ID
app.delete('/tarefas/:id', async (req, res) => {
    try {
        await Tarefa.findByIdAndDelete(req.params.id);
        res.json({ mensagem: "Tarefa removida com sucesso!" });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao remover tarefa" });
    }
});

// 6. LIGAR O MOTOR (O servidor começa a ouvir)
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`🚀 Servidor voando na porta ${PORTA}!`);
    console.log(`Link local: http://localhost:${PORTA}`);
});