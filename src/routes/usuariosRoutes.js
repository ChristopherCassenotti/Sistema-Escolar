const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosControllers');

router.get('/', usuariosController.listarUsuarios);

module.exports = router;