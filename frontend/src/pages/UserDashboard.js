import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Card,
  CardContent,
  Chip,
  IconButton,
  Alert,
  CircularProgress
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import BarChartIcon from '@mui/icons-material/BarChart';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import TableChartIcon from '@mui/icons-material/TableChart';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// API Functions (simuladas - reemplazar con tu api.js)
const API_URL = 'http://localhost:4000/api';

const apiService = {
  async getClientes() {
    try {
      const res = await fetch(`${API_URL}/clientes`);
      return res.json();
    } catch (error) {
      console.error('Error fetching clientes:', error);
      return [];
    }
  },

  async addCliente(cliente) {
    try {
      const res = await fetch(`${API_URL}/clientes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cliente),
      });
      return res.json();
    } catch (error) {
      console.error('Error adding cliente:', error);
      throw error;
    }
  },

  async getProductos() {
    try {
      const res = await fetch(`${API_URL}/productos`);
      return res.json();
    } catch (error) {
      console.error('Error fetching productos:', error);
      return [];
    }
  },

  async addProducto(producto) {
    try {
      const res = await fetch(`${API_URL}/productos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(producto),
      });
      return res.json();
    } catch (error) {
      console.error('Error adding producto:', error);
      throw error;
    }
  }
};

// Datos iniciales (fallback si la API no está disponible)
const initialVentas = [
  { id: 1, cliente: 'María López', producto: 'Laptop', total: 1200, fecha: '2025-08-28', clienteId: 1 },
  { id: 2, cliente: 'Carlos Pérez', producto: 'Mouse', total: 25, fecha: '2025-08-28', clienteId: 2 },
  { id: 3, cliente: 'Ana Torres', producto: 'Monitor', total: 180, fecha: '2025-08-27', clienteId: 3 },
  { id: 4, cliente: 'Luis Gómez', producto: 'Teclado', total: 45, fecha: '2025-08-27', clienteId: 4 },
  { id: 5, cliente: 'María López', producto: 'Monitor', total: 180, fecha: '2025-08-26', clienteId: 1 },
  { id: 6, cliente: 'Carlos Pérez', producto: 'Teclado', total: 45, fecha: '2025-08-26', clienteId: 2 },
];

const initialClientes = [
  { id: 1, nombre: 'María López', email: 'maria@email.com', telefono: '555-1234', totalCompras: 1380, ultimaCompra: '2025-08-28' },
  { id: 2, nombre: 'Carlos Pérez', email: 'carlos@email.com', telefono: '555-5678', totalCompras: 70, ultimaCompra: '2025-08-28' },
  { id: 3, nombre: 'Ana Torres', email: 'ana@email.com', telefono: '555-8765', totalCompras: 180, ultimaCompra: '2025-08-27' },
  { id: 4, nombre: 'Luis Gómez', email: 'luis@email.com', telefono: '555-4321', totalCompras: 45, ultimaCompra: '2025-08-27' },
];

const initialProductos = [
  { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, vendidos: 1 },
  { id: 2, nombre: 'Mouse', precio: 25, stock: 50, vendidos: 1 },
  { id: 3, nombre: 'Monitor', precio: 180, stock: 25, vendidos: 2 },
  { id: 4, nombre: 'Teclado', precio: 45, stock: 30, vendidos: 2 },
];

const UserDashboard = ({ usuario }) => {
  const [ventas, setVentas] = useState(initialVentas);
  const [clientes, setClientes] = useState(initialClientes);
  const [productos, setProductos] = useState(initialProductos);
  
  // Estados para diálogos
  const [openVenta, setOpenVenta] = useState(false);
  const [openCliente, setOpenCliente] = useState(false);
  const [openProducto, setOpenProducto] = useState(false);
  
  // Estados para formularios
  const [ventaForm, setVentaForm] = useState({ cliente: '', producto: '', total: '', fecha: '' });
  const [clienteForm, setClienteForm] = useState({ nombre: '', email: '', telefono: '' });
  const [productoForm, setProductoForm] = useState({ nombre: '', precio: '', stock: '' });
  
  // Estados para errores y loading
  const [ventaError, setVentaError] = useState('');
  const [clienteError, setClienteError] = useState('');
  const [productoError, setProductoError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sidebarSelected, setSidebarSelected] = useState('Dashboard');

  // Cargar datos al inicio
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [clientesData, productosData] = await Promise.all([
        apiService.getClientes(),
        apiService.getProductos()
      ]);
      
      if (clientesData && clientesData.length > 0) {
        setClientes(clientesData);
      }
      if (productosData && productosData.length > 0) {
        setProductos(productosData);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Simulación de API calls para ventas
  const saveVentaToDB = async (nuevaVenta) => {
    try {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { success: true, id: Date.now() };
    } catch (error) {
      console.error('Error guardando venta:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  // Calcular métricas dinámicamente
  const calcularMetricas = () => {
    const today = new Date().toISOString().split('T')[0];
    const ventasHoy = ventas.filter(v => v.fecha === today);
    const ventasHoyTotal = ventasHoy.reduce((sum, v) => sum + v.total, 0);
    
    return {
      ventasHoy: ventasHoyTotal,
      totalClientes: clientes.length,
      totalProductos: productos.length,
      ventasUltimos7Dias: ventas.filter(v => {
        const fechaVenta = new Date(v.fecha);
        const hace7Dias = new Date();
        hace7Dias.setDate(hace7Dias.getDate() - 7);
        return fechaVenta >= hace7Dias;
      }).length
    };
  };

  const metricas = calcularMetricas();

  // Datos para gráficas
  const datosVentasPorDia = () => {
    const ventasPorDia = {};
    ventas.forEach(venta => {
      const fecha = new Date(venta.fecha).toLocaleDateString('es-MX');
      ventasPorDia[fecha] = (ventasPorDia[fecha] || 0) + venta.total;
    });
    
    return Object.entries(ventasPorDia).map(([fecha, total]) => ({
      fecha,
      total
    })).slice(-7);
  };

  const datosProductosVendidos = () => {
    const productoVentas = {};
    ventas.forEach(venta => {
      productoVentas[venta.producto] = (productoVentas[venta.producto] || 0) + 1;
    });
    
    return Object.entries(productoVentas).map(([producto, cantidad]) => ({
      producto,
      cantidad
    }));
  };

  const COLORS = ['#00bcd4', '#3949ab', '#ff9800', '#4caf50', '#e91e63'];

  // Handlers para Nueva Venta
  const handleOpenVenta = () => {
    setVentaForm({ 
      cliente: '', 
      producto: '', 
      total: '', 
      fecha: new Date().toISOString().split('T')[0]
    });
    setVentaError('');
    setOpenVenta(true);
  };

  const handleChangeVenta = (e) => {
    const { name, value } = e.target;
    setVentaForm(prev => ({ ...prev, [name]: value }));
    
    if (name === 'producto') {
      const producto = productos.find(p => p.nombre === value);
      if (producto) {
        setVentaForm(prev => ({ ...prev, total: producto.precio }));
      }
    }
  };

  const handleGuardarVenta = async () => {
    if (!ventaForm.cliente || !ventaForm.producto || !ventaForm.total) {
      setVentaError('Todos los campos son obligatorios');
      return;
    }

    if (isNaN(Number(ventaForm.total)) || Number(ventaForm.total) <= 0) {
      setVentaError('El total debe ser un número válido mayor a 0');
      return;
    }

    const nuevaVenta = {
      ...ventaForm,
      id: Date.now(),
      total: Number(ventaForm.total),
      fecha: ventaForm.fecha || new Date().toISOString().split('T')[0]
    };

    const resultado = await saveVentaToDB(nuevaVenta);
    
    if (resultado.success) {
      setVentas(prev => [nuevaVenta, ...prev]);
      setOpenVenta(false);
      
      setClientes(prev => prev.map(cliente => 
        cliente.nombre === nuevaVenta.cliente 
          ? { 
              ...cliente, 
              totalCompras: cliente.totalCompras + nuevaVenta.total,
              ultimaCompra: nuevaVenta.fecha 
            }
          : cliente
      ));
    } else {
      setVentaError('Error al guardar la venta. Intenta nuevamente.');
    }
  };

  // Handlers para Nuevo Cliente
  const handleOpenCliente = () => {
    setClienteForm({ nombre: '', email: '', telefono: '' });
    setClienteError('');
    setOpenCliente(true);
  };

  const handleChangeCliente = (e) => {
    const { name, value } = e.target;
    setClienteForm(prev => ({ ...prev, [name]: value }));
  };

  const handleGuardarCliente = async () => {
    if (!clienteForm.nombre || !clienteForm.email || !clienteForm.telefono) {
      setClienteError('Todos los campos son obligatorios');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(clienteForm.email)) {
      setClienteError('Ingresa un email válido');
      return;
    }

    try {
      setLoading(true);
      
      const nuevoCliente = {
        ...clienteForm,
        id: Date.now(),
        totalCompras: 0,
        ultimaCompra: null
      };

      // Intentar guardar en la API
      try {
        const resultado = await apiService.addCliente(nuevoCliente);
        if (resultado.id) {
          nuevoCliente.id = resultado.id;
        }
      } catch (apiError) {
        console.warn('API no disponible, guardando localmente:', apiError);
      }

      setClientes(prev => [...prev, nuevoCliente]);
      setOpenCliente(false);
      setClienteForm({ nombre: '', email: '', telefono: '' });
      
    } catch (error) {
      setClienteError('Error al guardar el cliente. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  // Handlers para Nuevo Producto
  const handleOpenProducto = () => {
    setProductoForm({ nombre: '', precio: '', stock: '' });
    setProductoError('');
    setOpenProducto(true);
  };

  const handleChangeProducto = (e) => {
    const { name, value } = e.target;
    setProductoForm(prev => ({ ...prev, [name]: value }));
  };

  const handleGuardarProducto = async () => {
    if (!productoForm.nombre || !productoForm.precio || !productoForm.stock) {
      setProductoError('Todos los campos son obligatorios');
      return;
    }

    if (isNaN(Number(productoForm.precio)) || Number(productoForm.precio) <= 0) {
      setProductoError('El precio debe ser un número válido mayor a 0');
      return;
    }

    if (isNaN(Number(productoForm.stock)) || Number(productoForm.stock) < 0) {
      setProductoError('El stock debe ser un número válido mayor o igual a 0');
      return;
    }

    try {
      setLoading(true);
      
      const nuevoProducto = {
        ...productoForm,
        id: Date.now(),
        precio: Number(productoForm.precio),
        stock: Number(productoForm.stock),
        vendidos: 0
      };

      // Intentar guardar en la API
      try {
        const resultado = await apiService.addProducto(nuevoProducto);
        if (resultado.id) {
          nuevoProducto.id = resultado.id;
        }
      } catch (apiError) {
        console.warn('API no disponible, guardando localmente:', apiError);
      }

      setProductos(prev => [...prev, nuevoProducto]);
      setOpenProducto(false);
      setProductoForm({ nombre: '', precio: '', stock: '' });
      
    } catch (error) {
      setProductoError('Error al guardar el producto. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleSidebarClick = (section) => {
    setSidebarSelected(section);
  };

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de que deseas cerrar sesión?')) {
      alert('Sesión cerrada');
    }
  };

  // Renderizado del contenido principal
  const renderMainContent = () => {
    switch (sidebarSelected) {
      case 'Dashboard':
        return (
          <>
            {/* Header con métricas */}
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h4" fontWeight={900} color="#23272f">
                Panel de Control
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ 
                  bgcolor: '#00bcd4', 
                  fontWeight: 700, 
                  px: 3, 
                  py: 1.5,
                  borderRadius: 2,
                  boxShadow: '0 4px 12px rgba(0,188,212,0.3)',
                  ':hover': { bgcolor: '#0097a7', boxShadow: '0 6px 16px rgba(0,188,212,0.4)' } 
                }}
                onClick={handleOpenVenta}
              >
                Nueva Venta
              </Button>
            </Box>

            {/* Tarjetas de métricas */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  background: 'linear-gradient(135deg, #00bcd4 0%, #0097a7 100%)', 
                  color: 'white',
                  borderRadius: 3,
                  overflow: 'hidden',
                  position: 'relative'
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          Ventas Hoy
                        </Typography>
                        <Typography variant="h4" fontWeight={700}>
                          ${metricas.ventasHoy.toLocaleString()}
                        </Typography>
                      </Box>
                      <AttachMoneyIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  background: 'linear-gradient(135deg, #3949ab 0%, #283593 100%)', 
                  color: 'white',
                  borderRadius: 3 
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          Total Clientes
                        </Typography>
                        <Typography variant="h4" fontWeight={700}>
                          {metricas.totalClientes}
                        </Typography>
                      </Box>
                      <PeopleIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  background: 'linear-gradient(135deg, #ff9800 0%, #f57c00 100%)', 
                  color: 'white',
                  borderRadius: 3 
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          Productos
                        </Typography>
                        <Typography variant="h4" fontWeight={700}>
                          {metricas.totalProductos}
                        </Typography>
                      </Box>
                      <Inventory2Icon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)', 
                  color: 'white',
                  borderRadius: 3 
                }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                          Ventas (7 días)
                        </Typography>
                        <Typography variant="h4" fontWeight={700}>
                          {metricas.ventasUltimos7Dias}
                        </Typography>
                      </Box>
                      <TrendingUpIcon sx={{ fontSize: 40, opacity: 0.8 }} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            {/* Gráficas */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={8}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3, height: 400 }}>
                  <Typography variant="h6" fontWeight={700} color="#23272f" mb={3}>
                    Ventas por Día (Últimos 7 días)
                  </Typography>
                  <ResponsiveContainer width="100%" height="85%">
                    <LineChart data={datosVentasPorDia()}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="fecha" />
                      <YAxis />
                      <Tooltip formatter={(value) => [`$${value}`, 'Ventas']} />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="total" 
                        stroke="#00bcd4" 
                        strokeWidth={3}
                        dot={{ fill: '#00bcd4', strokeWidth: 2, r: 6 }}
                        activeDot={{ r: 8, stroke: '#00bcd4', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>

              <Grid item xs={12} md={4}>
                <Paper elevation={3} sx={{ p: 3, borderRadius: 3, height: 400 }}>
                  <Typography variant="h6" fontWeight={700} color="#23272f" mb={3}>
                    Productos Más Vendidos
                  </Typography>
                  <ResponsiveContainer width="100%" height="85%">
                    <PieChart>
                      <Pie
                        data={datosProductosVendidos()}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ producto, percent }) => `${producto} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="cantidad"
                      >
                        {datosProductosVendidos().map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Paper>
              </Grid>
            </Grid>

            {/* Ventas recientes */}
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} color="#23272f" mb={3}>
                Ventas Recientes
              </Typography>
              <Box sx={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ background: 'linear-gradient(90deg, #f8fafc 0%, #e3f0ff 100%)' }}>
                      <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700, borderRadius: '8px 0 0 8px' }}>Cliente</th>
                      <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Producto</th>
                      <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Total</th>
                      <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700, borderRadius: '0 8px 8px 0' }}>Fecha</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ventas.slice(0, 5).map((venta, index) => (
                      <tr key={venta.id} style={{ 
                        borderBottom: '1px solid #f0f0f0',
                        background: index % 2 === 0 ? '#fafafa' : 'white'
                      }}>
                        <td style={{ padding: 16, fontWeight: 500 }}>{venta.cliente}</td>
                        <td style={{ padding: 16 }}>
                          <Chip 
                            label={venta.producto} 
                            size="small" 
                            sx={{ bgcolor: '#e3f0ff', color: '#3949ab' }}
                          />
                        </td>
                        <td style={{ padding: 16, fontWeight: 600, color: '#00bcd4' }}>${venta.total.toLocaleString()}</td>
                        <td style={{ padding: 16, color: '#666' }}>
                          {new Date(venta.fecha).toLocaleDateString('es-MX')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Box>
            </Paper>
          </>
        );

      case 'Clientes':
        return (
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h5" fontWeight={700} color="#23272f">
                Gestión de Clientes
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ bgcolor: '#3949ab', ':hover': { bgcolor: '#283593' } }}
                onClick={handleOpenCliente}
              >
                Nuevo Cliente
              </Button>
            </Box>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={3}>
              {clientes.map((cliente) => (
                <Grid item xs={12} md={6} lg={4} key={cliente.id}>
                  <Card elevation={2} sx={{ 
                    borderRadius: 2, 
                    transition: 'all 0.3s ease',
                    ':hover': { 
                      transform: 'translateY(-4px)', 
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)' 
                    }
                  }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: '#00bcd4', mr: 2, width: 48, height: 48 }}>
                          {cliente.nombre.charAt(0)}
                        </Avatar>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h6" fontWeight={600}>
                            {cliente.nombre}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            ID: {cliente.id}
                          </Typography>
                        </Box>
                        <Box>
                          <IconButton size="small" sx={{ mr: 1 }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                      
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          📧 {cliente.email}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          📞 {cliente.telefono}
                        </Typography>
                      </Box>
                      
                      <Divider sx={{ my: 2 }} />
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="caption" color="text.secondary">
                            Total Compras
                          </Typography>
                          <Typography variant="h6" fontWeight={600} color="#00bcd4">
                            ${cliente.totalCompras.toLocaleString()}
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="caption" color="text.secondary">
                            Última Compra
                          </Typography>
                          <Typography variant="body2" fontWeight={500}>
                            {cliente.ultimaCompra ? new Date(cliente.ultimaCompra).toLocaleDateString('es-MX') : 'Sin compras'}
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        );

      case 'Productos':
        return (
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h5" fontWeight={700} color="#23272f">
                Inventario de Productos
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                sx={{ bgcolor: '#ff9800', ':hover': { bgcolor: '#f57c00' } }}
                onClick={handleOpenProducto}
              >
                Nuevo Producto
              </Button>
            </Box>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={3}>
              {productos.map((producto) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={producto.id}>
                  <Card elevation={2} sx={{ 
                    borderRadius: 2,
                    transition: 'all 0.3s ease',
                    ':hover': { 
                      transform: 'translateY(-4px)', 
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)' 
                    }
                  }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                        <Typography variant="h6" fontWeight={600}>
                          {producto.nombre}
                        </Typography>
                        <Box>
                          <IconButton size="small" sx={{ mr: 1 }}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error">
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                      
                      <Typography variant="h5" fontWeight={700} color="#ff9800" sx={{ mb: 2 }}>
                        ${producto.precio.toLocaleString()}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          Stock:
                        </Typography>
                        <Chip 
                          label={producto.stock}
                          size="small"
                          color={producto.stock > 20 ? 'success' : producto.stock > 5 ? 'warning' : 'error'}
                        />
                      </Box>
                      
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2" color="text.secondary">
                          Vendidos:
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {producto.vendidos}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        );

      case 'Ventas':
        return (
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h5" fontWeight={700} color="#23272f">
                Historial de Ventas
              </Typography>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleOpenVenta}
                sx={{ bgcolor: '#00bcd4', ':hover': { bgcolor: '#0097a7' } }}
              >
                Nueva Venta
              </Button>
            </Box>
            <Divider sx={{ mb: 3 }} />
            
            <Box sx={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'linear-gradient(90deg, #f8fafc 0%, #e3f0ff 100%)' }}>
                    <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>ID</th>
                    <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Cliente</th>
                    <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Producto</th>
                    <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Total</th>
                    <th style={{ padding: 16, textAlign: 'left', color: '#3949ab', fontWeight: 700 }}>Fecha</th>
                    <th style={{ padding: 16, textAlign: 'center', color: '#3949ab', fontWeight: 700 }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {ventas.map((venta, index) => (
                    <tr key={venta.id} style={{ 
                      borderBottom: '1px solid #f0f0f0',
                      background: index % 2 === 0 ? '#fafafa' : 'white'
                    }}>
                      <td style={{ padding: 16, fontWeight: 500 }}>#{venta.id}</td>
                      <td style={{ padding: 16 }}>{venta.cliente}</td>
                      <td style={{ padding: 16 }}>
                        <Chip 
                          label={venta.producto} 
                          size="small" 
                          sx={{ bgcolor: '#e3f0ff', color: '#3949ab' }}
                        />
                      </td>
                      <td style={{ padding: 16, fontWeight: 600, color: '#00bcd4' }}>
                        ${venta.total.toLocaleString()}
                      </td>
                      <td style={{ padding: 16, color: '#666' }}>
                        {new Date(venta.fecha).toLocaleDateString('es-MX')}
                      </td>
                      <td style={{ padding: 16, textAlign: 'center' }}>
                        <IconButton size="small" sx={{ mr: 1 }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Box>
          </Paper>
        );

      default:
        return <Typography>Sección no encontrada</Typography>;
    }
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      {/* Sidebar */}
      <Box sx={{ 
        width: 280, 
        bgcolor: 'white', 
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Header del sidebar */}
        <Box sx={{ p: 3, borderBottom: '1px solid #eee' }}>
          <Typography variant="h5" fontWeight={900} color="#23272f">
            💼 Mi Negocio
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Bienvenido, {usuario?.nombre || 'Usuario'}
          </Typography>
        </Box>

        {/* Menu items */}
        <List sx={{ flex: 1, p: 2 }}>
          {[
            { name: 'Dashboard', icon: <DashboardIcon />, section: 'Dashboard' },
            { name: 'Clientes', icon: <PeopleIcon />, section: 'Clientes' },
            { name: 'Productos', icon: <Inventory2Icon />, section: 'Productos' },
            { name: 'Ventas', icon: <TableChartIcon />, section: 'Ventas' },
            { name: 'Reportes', icon: <BarChartIcon />, section: 'Reportes' }
          ].map((item) => (
            <ListItem 
              button 
              key={item.name}
              onClick={() => handleSidebarClick(item.section)}
              sx={{ 
                borderRadius: 2, 
                mb: 1,
                bgcolor: sidebarSelected === item.section ? '#e3f0ff' : 'transparent',
                color: sidebarSelected === item.section ? '#3949ab' : '#666',
                fontWeight: sidebarSelected === item.section ? 600 : 400,
                transition: 'all 0.2s ease',
                ':hover': { 
                  bgcolor: sidebarSelected === item.section ? '#e3f0ff' : '#f5f5f5',
                  transform: 'translateX(4px)'
                }
              }}
            >
              <ListItemIcon sx={{ 
                color: sidebarSelected === item.section ? '#3949ab' : '#666',
                minWidth: 40
              }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.name} 
                primaryTypographyProps={{ 
                  fontWeight: sidebarSelected === item.section ? 600 : 400
                }}
              />
            </ListItem>
          ))}
        </List>

        {/* Logout button */}
        <Box sx={{ p: 2, borderTop: '1px solid #eee' }}>
          <ListItem 
            button 
            onClick={handleLogout}
            sx={{ 
              borderRadius: 2,
              color: '#e91e63',
              ':hover': { bgcolor: '#fff5f5' }
            }}
          >
            <ListItemIcon sx={{ color: '#e91e63', minWidth: 40 }}>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Cerrar Sesión" />
          </ListItem>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ flex: 1, p: 3, overflow: 'auto' }}>
        {renderMainContent()}
      </Box>

      {/* Dialog para Nueva Venta */}
      <Dialog 
        open={openVenta} 
        onClose={() => setOpenVenta(false)}
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          bgcolor: '#00bcd4',
          color: 'white',
          fontWeight: 700
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <ShoppingCartIcon sx={{ mr: 1 }} />
            Nueva Venta
          </Box>
          <IconButton 
            onClick={() => setOpenVenta(false)}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {ventaError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {ventaError}
            </Alert>
          )}
          
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Cliente"
                name="cliente"
                value={ventaForm.cliente}
                onChange={handleChangeVenta}
                margin="normal"
              >
                {clientes.map((cliente) => (
                  <MenuItem key={cliente.id} value={cliente.nombre}>
                    {cliente.nombre}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Producto"
                name="producto"
                value={ventaForm.producto}
                onChange={handleChangeVenta}
                margin="normal"
              >
                {productos.map((producto) => (
                  <MenuItem key={producto.id} value={producto.nombre}>
                    {producto.nombre} - ${producto.precio}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Total"
                name="total"
                type="number"
                value={ventaForm.total}
                onChange={handleChangeVenta}
                margin="normal"
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>
                }}
              />
            </Grid>
            
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Fecha"
                name="fecha"
                type="date"
                value={ventaForm.fecha}
                onChange={handleChangeVenta}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button 
            onClick={() => setOpenVenta(false)}
            variant="outlined"
            sx={{ mr: 2 }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleGuardarVenta}
            variant="contained"
            disabled={loading}
            sx={{ 
              bgcolor: '#00bcd4',
              ':hover': { bgcolor: '#0097a7' },
              minWidth: 120
            }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para Nuevo Cliente */}
      <Dialog 
        open={openCliente} 
        onClose={() => setOpenCliente(false)}
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          bgcolor: '#3949ab',
          color: 'white',
          fontWeight: 700
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <PeopleIcon sx={{ mr: 1 }} />
            Nuevo Cliente
          </Box>
          <IconButton 
            onClick={() => setOpenCliente(false)}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {clienteError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {clienteError}
            </Alert>
          )}
          
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nombre Completo"
                name="nombre"
                value={clienteForm.nombre}
                onChange={handleChangeCliente}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Correo Electrónico"
                name="email"
                type="email"
                value={clienteForm.email}
                onChange={handleChangeCliente}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Teléfono"
                name="telefono"
                value={clienteForm.telefono}
                onChange={handleChangeCliente}
                margin="normal"
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button 
            onClick={() => setOpenCliente(false)}
            variant="outlined"
            sx={{ mr: 2 }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleGuardarCliente}
            variant="contained"
            disabled={loading}
            sx={{ 
              bgcolor: '#3949ab',
              ':hover': { bgcolor: '#283593' },
              minWidth: 120
            }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para Nuevo Producto */}
      <Dialog 
        open={openProducto} 
        onClose={() => setOpenProducto(false)}
        maxWidth="sm" 
        fullWidth
        PaperProps={{ sx: { borderRadius: 3 } }}
      >
        <DialogTitle sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          bgcolor: '#ff9800',
          color: 'white',
          fontWeight: 700
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Inventory2Icon sx={{ mr: 1 }} />
            Nuevo Producto
          </Box>
          <IconButton 
            onClick={() => setOpenProducto(false)}
            sx={{ color: 'white' }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          {productoError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {productoError}
            </Alert>
          )}
          
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nombre del Producto"
                name="nombre"
                value={productoForm.nombre}
                onChange={handleChangeProducto}
                margin="normal"
                required
              />
            </Grid>
            
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Precio"
                name="precio"
                type="number"
                value={productoForm.precio}
                onChange={handleChangeProducto}
                margin="normal"
                required
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 1 }}>$</Typography>
                }}
              />
            </Grid>
            
            <Grid item xs={6}>
              <TextField
                fullWidth
                label="Stock Inicial"
                name="stock"
                type="number"
                value={productoForm.stock}
                onChange={handleChangeProducto}
                margin="normal"
                required
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, pt: 0 }}>
          <Button 
            onClick={() => setOpenProducto(false)}
            variant="outlined"
            sx={{ mr: 2 }}
          >
            Cancelar
          </Button>
          <Button 
            onClick={handleGuardarProducto}
            variant="contained"
            disabled={loading}
            sx={{ 
              bgcolor: '#ff9800',
              ':hover': { bgcolor: '#f57c00' },
              minWidth: 120
            }}
          >
            {loading ? <CircularProgress size={20} color="inherit" /> : 'Guardar'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default UserDashboard