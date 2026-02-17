const pool = require('../database/db');

//GET
const listarUsuarios = async(req, res) =>{
    try{
        const resultado = await pool.query('SELECT * FROM usuarios');
        res.json(resultado.rows);
    }
    catch(err){
        console.error(err.message);
        res.status(500).send('Erro no servidor');
    }
};

//POST
const inserirUsuario = async(req, res) => {
    const {nome, email, senha, tipo} = req.body;
    try{
        
        const novoUsuario = await pool.query('INSERT INTO usuarios(nome, email, senha, tipo) VALUES ($1, $2, $3, $4) RETURNING *', 
            [nome, email, senha, tipo]);
        
        res.status(201).json(novoUsuario.rows[0]);
    }
    catch(err){
        res.status(500).json({erro: err.message});
    }
}


module.exports = { listarUsuarios, inserirUsuario };