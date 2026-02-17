require('dotenv').config();

const express = require('express');
const { listarUsuarios } = require('./src/controllers/usuariosControllers');
const app = express();

app.use(express.json());


app.get('/usuarios', listarUsuarios);


const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`);
})