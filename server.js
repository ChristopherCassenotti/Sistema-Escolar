require('dotenv').config();

const express = require('express');
const usuariosRoutes = require('./src/routes/usuariosRoutes');
const app = express();

app.use(express.json());


app.use('/usuarios', usuariosRoutes);


const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`Servidor rodando na porta ${PORT}`);
})