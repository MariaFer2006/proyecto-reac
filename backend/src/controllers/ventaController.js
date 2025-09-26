const Venta = require('../models/Venta');
const Cliente = require('../models/Cliente');

// Crear una nueva venta
exports.crearVenta = async (req, res) => {
    try {
        const { cliente, productos, metodoPago } = req.body;

        // Validar que el cliente existe
        const clienteExiste = await Cliente.findById(cliente);
        if (!clienteExiste) {
            return res.status(404).json({ error: 'Cliente no encontrado' });
        }

        // Calcular totales
        let totalVenta = 0;
        const productosConTotal = productos.map(producto => {
            const total = producto.cantidad * producto.precio;
            totalVenta += total;
            return {
                ...producto,
                total: total
            };
        });

        // Crear la venta
        const nuevaVenta = new Venta({
            cliente,
            productos: productosConTotal,
            totalVenta,
            metodoPago: metodoPago || 'efectivo'
        });

        await nuevaVenta.save();
        
        // Devolver la venta poblada con información del cliente
        const ventaCompleta = await Venta.findById(nuevaVenta._id).populate('cliente', 'nombre correo telefono');
        
        res.status(201).json(ventaCompleta);
    } catch (error) {
        console.error('Error al crear venta:', error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener todas las ventas
exports.obtenerVentas = async (req, res) => {
    try {
        const ventas = await Venta.find()
            .populate('cliente', 'nombre correo telefono')
            .sort({ fechaVenta: -1 }); // Más recientes primero
        
        res.json(ventas);
    } catch (error) {
        console.error('Error al obtener ventas:', error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener ventas por rango de fechas (para gráficas)
exports.obtenerVentasPorFecha = async (req, res) => {
    try {
        const { fechaInicio, fechaFin } = req.query;
        
        let filtro = {};
        if (fechaInicio || fechaFin) {
            filtro.fechaVenta = {};
            if (fechaInicio) filtro.fechaVenta.$gte = new Date(fechaInicio);
            if (fechaFin) filtro.fechaVenta.$lte = new Date(fechaFin);
        }

        const ventas = await Venta.find(filtro)
            .populate('cliente', 'nombre')
            .sort({ fechaVenta: -1 });

        res.json(ventas);
    } catch (error) {
        console.error('Error al obtener ventas por fecha:', error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener estadísticas de ventas
exports.obtenerEstadisticas = async (req, res) => {
    try {
        const hoy = new Date();
        const inicioMes = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
        const finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

        // Ventas del mes actual
        const ventasMes = await Venta.find({
            fechaVenta: { $gte: inicioMes, $lte: finMes }
        });

        // Total de ventas del mes
        const totalMes = ventasMes.reduce((sum, venta) => sum + venta.totalVenta, 0);

        // Ventas por día del mes (para gráfica)
        const ventasPorDia = [];
        for (let dia = 1; dia <= finMes.getDate(); dia++) {
            const fechaDia = new Date(hoy.getFullYear(), hoy.getMonth(), dia);
            const ventasDelDia = ventasMes.filter(venta => 
                venta.fechaVenta.getDate() === dia
            );
            const totalDia = ventasDelDia.reduce((sum, venta) => sum + venta.totalVenta, 0);
            
            ventasPorDia.push({
                dia: dia,
                fecha: fechaDia.toISOString().split('T')[0],
                total: totalDia,
                cantidadVentas: ventasDelDia.length
            });
        }

        res.json({
            totalMes,
            cantidadVentasMes: ventasMes.length,
            ventasPorDia
        });
    } catch (error) {
        console.error('Error al obtener estadísticas:', error);
        res.status(500).json({ error: error.message });
    }
};

// Obtener una venta específica
exports.obtenerVenta = async (req, res) => {
    try {
        const venta = await Venta.findById(req.params.id).populate('cliente');
        if (!venta) {
            return res.status(404).json({ error: 'Venta no encontrada' });
        }
        res.json(venta);
    } catch (error) {
        console.error('Error al obtener venta:', error);
        res.status(500).json({ error: error.message });
    }
};