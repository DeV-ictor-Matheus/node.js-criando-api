import mongoose from "mongoose";
import { autorSchema } from "./Autor.js";

//Schema é um objeto de configuração que define a estrutura e as propriedades de um documento(Neste caso: livro)
const livroSchema = new mongoose.Schema({
    id: { type: mongoose.Schema.Types.ObjectId },
    titulo: { type: String, required: true },
    editora: { type: String },
    preco: { type: Number },
    paginas: { type: Number },
    autor: autorSchema
}, { versionKey: false });

const livro = mongoose.model("livros", livroSchema); //Informar qual o modelo se refere e qual o schema desse livro em questão/ quais as propriedades do documento

export default livro;
//Esse é o formato que o mongoose tem de definir um Schema e um modelo
//Models e Schemas - São conceitos relacionados a APIs e não ao mongoose de fato
//Modelo é um objeto que representa uma coleção na base de dados
//Modelo é uma interface - Modelo livros como uma interface para que a nossa API interaja com a coleção de livros no MongoDB