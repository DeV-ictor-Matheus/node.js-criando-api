import express from "express";
import LivroController from "../controllers/livroController.js";
import livro from "../models/Livro.js";
//Express - Gerenciamento de rotas

const routes = express.Router(); //Esse é um método específico do express de lidar com as rotas

routes.get("/livros", LivroController.listarLivros);
routes.get("/livros/busca", LivroController.listarLivrosPorEditora);
routes.get("/livros/:id", LivroController.listarLivroPorId);
routes.post("/livros", LivroController.cadastrarLivro);
routes.put("/livros/:id", LivroController.atualizarLivro);
routes.delete("/livros/:id", LivroController.excluirLivro); 
//O segundo parâmetro era função callback que executava em app.js e foi transferida para livroController
//atentar que a rota em /livros é a mesma, porém os métodos são diferentes - .get e .post

export default routes;
