import express from "express";
import livros from "./livrosRoutes.js";
import autor from "./autorRoutes.js";

//Ponto de entrada das rotas

//Objetivo dessa função é agrupar todas as rotas que vamos receber
const routes = (app) => { //esse app é a instância do express que está sendo chamada em app.js
    app.route("/").get((req, res) => res.status(200).send("Curso de Node.js"));
    app.use(express.json(), livros, autor);
};

export default routes;
