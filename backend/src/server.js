const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

const app = express();
const PORT = 4000;

// Conectar a BD
connectDB();

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Rutas
const usuarioRoutes = require('./routes/usuarioRouters');
app.use('/api/usuarios', usuarioRoutes);

const clienteRoutes = require('./routes/clienteRoutes'); // Crear este archivo si no existe
app.use('/api/clientes', clienteRoutes);

const ventaRoutes = require('./routes/ventaRoutes');
app.use('/api/ventas', ventaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ mensaje: 'Servidor funcionando correctamente' });
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
});
