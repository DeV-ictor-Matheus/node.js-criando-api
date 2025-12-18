import mongoose from "mongoose";

const autorSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    nome: { type: String, required: true }, //required - propriedade obrigatória 
    nacionalidade: { type: String }
}, { versionKey: false });

const autor = mongoose.model("autores", autorSchema);

export { autor, autorSchema };
//Autor faz parte de livro
//autorSchema é exportado pois ele pode ser utilizado como uma propriedade de livro
//A API criada, tem as mesmas funcionalidades para livro que quero adicionar em autor - CRUD
//Adicionar essas funcionalidades em Controladores e Rotas