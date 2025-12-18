//import http from "http";
import "dotenv/config";
import app from "./src/app.js";

const PORT = 3000; //3000 é a porta lógica onde a conexão vai acontecer

/*const rotas = {
    "/": "Curso de Express API",
    "/livros": "Entrei na rota livros",
    "/autores": "Entrei na rota autores"
};

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(rotas[req.url]);
});*/

app.listen(PORT, () => { 
    console.log("Servidor Escutando!");
});
