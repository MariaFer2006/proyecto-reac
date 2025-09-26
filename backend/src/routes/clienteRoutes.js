const express = require('express');
const router = express.Router();
const clienteController = require('../controllers/clienteController');

// POST /api/clientes - Crear cliente
router.post('/', clienteController.crearCliente);

// GET /api/clientes - Obtener todos los clientes
router.get('/', clienteController.obtenerClientes);

// PUT /api/clientes/:id - Actualizar cliente
router.put('/:id', clienteController.actualizarCliente);

// DELETE /api/clientes/:id - Eliminar cliente
router.delete('/:id', clienteController.eliminarCliente);

module.exports = router;