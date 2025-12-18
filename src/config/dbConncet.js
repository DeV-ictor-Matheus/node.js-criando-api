import mongoose, { mongo } from "mongoose";

async function conectaNaDatabase() {
    mongoose.connect(process.env.DB_CONNECTION_STRING); //Forma de proteger dados sensíveis

    return mongoose.connection;
} 

export default conectaNaDatabase;
/*Cria um arquivo .env na base de dados
deixa essa string: DB_CONNECTION_STRING (tudo em letra maiúscula msm)
chama o arquivo em .gitignore
inicia o .env no ponto mais externo da aplicação, neste caso será o server
por fim, substitui a string de conexão por process.env.db_connection_string
assim a variável fica apenas local e não abre em outras áreas*/
