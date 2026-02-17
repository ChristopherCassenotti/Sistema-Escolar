const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosControllers');

//GET
router.get('/', usuariosController.listarUsuarios);

//POST
router.post('/', usuariosController.inserirUsuario);

module.exports = router;