const pool = require('../database/db');

const listarUsuarios = async(req, res) =>{
    try{
        const resultado = await pool.query('SELECT id, nome, tipo FROM usuarios');
        res.json(resultado.rows);
    }
    catch(err){
        console.error(err.message);
        res.status(500).send('Erro no servidor');
    }
};


module.exports = { listarUsuarios };