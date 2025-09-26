const express = require('express');
const router = express.Router();
const ventaController = require('../controllers/ventaController');

// POST /api/ventas - Crear nueva venta
router.post('/', ventaController.crearVenta);

// GET /api/ventas - Obtener todas las ventas
router.get('/', ventaController.obtenerVentas);

// GET /api/ventas/estadisticas - Obtener estadísticas para gráficas
router.get('/estadisticas', ventaController.obtenerEstadisticas);

// GET /api/ventas/por-fecha - Obtener ventas por rango de fechas
router.get('/por-fecha', ventaController.obtenerVentasPorFecha);

// GET /api/ventas/:id - Obtener una venta específica
router.get('/:id', ventaController.obtenerVenta);

module.exports = router;