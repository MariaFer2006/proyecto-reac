const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// Registro de usuario
router.post('/register', usuarioController.registrar);

// Login de usuario
router.post('/login', usuarioController.login);

// Ruta de prueba
router.get('/', (req, res) => {
  res.send('Ruta de usuarios funcionando 🚀');
});

module.exports = router;
