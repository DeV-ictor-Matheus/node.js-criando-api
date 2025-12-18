import express from "express";
import conectaNaDatabase from "./config/dbConncet.js";
//import livro from "./models/Livro.js"; -> Como foi criado um arquivo index.js para centralizar as rotas, a responsabilidade passou para o controller, sendo assim preciso importar de routes...
import routes from "./routes/index.js";
//Como foi importado arquivos de routes, não é mais necessário ter algumas coisas nesse arquivo, podendo ser excluido para ficar mais visual e mais fácil de fazer manutenção

const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
    console.error("Erro de conexão", erro);
});

conexao.once("open", () => {
    console.log("Conexão com o banco feita com sucesso");
});

const app = express();
routes(app);
//app.use(express.json()); -> passou a responsabilidade de middleware para as rotas 
//middleware - em express, servem para ter acesso as requisições e às respostas, e fazem algumas ações: modificar objeto, passar infos extras, etc...

/*const livros = [ //Não precisa mais desse array, pois foi importado "./models/Livro.js"
    {
        id: 1,
        titulo: "O Senhor dos Anéis"
    },
    {
        id: 2,
        titulo: "O Hobbit"
    }
]*/

/*function buscaLivro(id) {
    return livros.findIndex(livro => {
        return livro.id === Number(id); //Dados no HTTP trafegam em formato string, então preciso fazer a comparação convertendo o id para NUMBER
    })
}*/ //Função relacionada ao array livros, então tbm pode ser deletada

/*app.get("/", (req, res) => { //Fazer com que o Express possa gerenciar as rotas setadas no arquivo server.js
    res.status(200).send("Curso de Node.js");
}); //A partir do momento que setou o express, não precisa mais fazer td a mão as definições do server - Definir variável de rotas e server
*/ //Excluido pois tá buscando de index.js

/*app.get("/livros", async (req, res) => {
    const listaLivros = await livro.find({}); //.find - Método do Mongoose que conecta com o atlas
    res.status(200).json(listaLivros); - livroController.js - Objetivo de deixar a função mais limpa
}); //.get é o método para "pegar" dados
*/
/*app.get("/livros/:id", (req, res) => { //Buscar ou obter dados
    const index = buscaLivro(req.params.id); //Função utilizada em livroControler - listarLivroPorId
    res.status(200).json(livros[index]);
})

app.post("/livros", (req, res) => { //Criar ou Cadastrar dados
    livros.push(req.body);
    res.status(201).send("livro cadastrado com sucesso");
});

app.put("/livros/:id", (req, res) => { //Alterar ou modificar dados
    const index = buscaLivro(req.params.id);
    livros[index].titulo = req.body.titulo;
    res.status(200).json(livros);
});*/

/*app.delete("/livros/:id", (req, res) => {
    const index = buscaLivro(req.params.id);
    livros.splice(index, 1); //Número do índice do array que quer deletar, 1 para deletar 1 elemento
    res.status(200).send("Livro removido com sucesso");
});*/

//CRUD - Create, Read, Update, Delete

export default app;
