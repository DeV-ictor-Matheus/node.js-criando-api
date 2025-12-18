import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js";
//Objetivo é centralizar toda a lógica relacionada às ações que podem ser feitas referente a aquisição do app.js

class LivroController {
    //Static usa método de uma classe sem precisar instanciar - Ex: ter q criar new livroContr...
    static async listarLivros (req, res) { //Usa o async pois vai acessar banco de dados
        try {
            const listaLivros = await livro.find({});
            res.status(200).json(listaLivros);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na requisição` });
        }
    };

    static async listarLivroPorId (req, res) { //Se é por ID, tem que ter referenciado na rota
        try {
            const id = req.params.id;
            const livroEncontrado = await livro.findById(id);
            res.status(200).json(livroEncontrado);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na requisição do livro` });
        }
    };

    static async cadastrarLivro (req, res) {
        const novoLivro = req.body;
        //const novoLivro = await livro.create(req.body); //Forma que o mongoose cadastra novo Livro - Processo de POST
        try {
            const autorEncontrado = await autor.findById(novoLivro.autor);
            const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc }};
            const livroCriado = await livro.create(livroCompleto);
            res.status(201).json({ message: "Criado com sucesso", livro: livroCriado });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - falha ao cadastrar livro` });
        }
    };

    static async atualizarLivro (req, res) { 
        try {
            const id = req.params.id;
            await livro.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: "Livro atualizado" });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na atualização` });
        }
    };

    static async excluirLivro (req, res) { 
        try {
            const id = req.params.id;
            await livro.findByIdAndDelete(id);
            res.status(200).json({ message: "Livro excluído com sucesso" });
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na exclusão` });
        }
    };

    static async listarLivrosPorEditora (req, res) {
        const editora = req.query.editora;
        try {
            const livrosPorEditora = await livro.find({ editora: editora }) //editora: editora - 1ºpropriedade | 2ºvariável chamada antes do try
            //Por padrão do javascript, posso deixar apenas 1 "editora" e já entenderia a informação
            res.status(200).json(livrosPorEditora);
        } catch (erro) {
            res.status(500).json({ message: `${erro.message} - Falha na busca` });
        }
    }
};

export default LivroController;
