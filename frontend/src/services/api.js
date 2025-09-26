// api.js - Servicio completo para el dashboard
const API_URL = 'http://localhost:4000/api';

// Configuración base para las peticiones
const defaultHeaders = {
  'Content-Type': 'application/json',
};

// Función helper para manejar respuestas
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
  }
  return response.json();
};

// Función helper para manejar errores de red
const handleNetworkError = (error, operation) => {
  console.error(`Error en ${operation}:`, error);
  throw new Error(`Error de conexión: ${error.message}`);
};

// ==========================================
// CLIENTES
// ==========================================

/**
 * Obtener todos los clientes
 */
export const getClientes = async () => {
  try {
    const response = await fetch(`${API_URL}/clientes`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener clientes');
  }
};

/**
 * Obtener un cliente por ID
 */
export const getClienteById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/clientes/${id}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `obtener cliente ${id}`);
  }
};

/**
 * Crear un nuevo cliente
 */
export const addCliente = async (cliente) => {
  try {
    // Validar datos requeridos
    if (!cliente.nombre || !cliente.email || !cliente.telefono) {
      throw new Error('Nombre, email y teléfono son campos obligatorios');
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cliente.email)) {
      throw new Error('El formato del email no es válido');
    }

    const clienteData = {
      nombre: cliente.nombre.trim(),
      email: cliente.email.trim().toLowerCase(),
      telefono: cliente.telefono.trim(),
      totalCompras: cliente.totalCompras || 0,
      ultimaCompra: cliente.ultimaCompra || null,
      fechaRegistro: new Date().toISOString(),
      activo: true
    };

    const response = await fetch(`${API_URL}/clientes`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(clienteData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'crear cliente');
  }
};

/**
 * Actualizar un cliente existente
 */
export const updateCliente = async (id, cliente) => {
  try {
    if (!id) {
      throw new Error('ID del cliente es requerido para actualizar');
    }

    const response = await fetch(`${API_URL}/clientes/${id}`, {
      method: 'PUT',
      headers: defaultHeaders,
      body: JSON.stringify({
        ...cliente,
        fechaActualizacion: new Date().toISOString()
      }),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `actualizar cliente ${id}`);
  }
};

/**
 * Eliminar un cliente
 */
export const deleteCliente = async (id) => {
  try {
    if (!id) {
      throw new Error('ID del cliente es requerido para eliminar');
    }

    const response = await fetch(`${API_URL}/clientes/${id}`, {
      method: 'DELETE',
      headers: defaultHeaders,
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `eliminar cliente ${id}`);
  }
};

// ==========================================
// PRODUCTOS
// ==========================================

/**
 * Obtener todos los productos
 */
export const getProductos = async () => {
  try {
    const response = await fetch(`${API_URL}/productos`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener productos');
  }
};

/**
 * Obtener un producto por ID
 */
export const getProductoById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/productos/${id}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `obtener producto ${id}`);
  }
};

/**
 * Crear un nuevo producto
 */
export const addProducto = async (producto) => {
  try {
    // Validar datos requeridos
    if (!producto.nombre || !producto.precio) {
      throw new Error('Nombre y precio son campos obligatorios');
    }

    if (isNaN(Number(producto.precio)) || Number(producto.precio) <= 0) {
      throw new Error('El precio debe ser un número válido mayor a 0');
    }

    if (producto.stock && (isNaN(Number(producto.stock)) || Number(producto.stock) < 0)) {
      throw new Error('El stock debe ser un número válido mayor o igual a 0');
    }

    const productoData = {
      nombre: producto.nombre.trim(),
      precio: Number(producto.precio),
      stock: Number(producto.stock) || 0,
      vendidos: 0,
      activo: true,
      fechaCreacion: new Date().toISOString(),
      descripcion: producto.descripcion || '',
      categoria: producto.categoria || 'General'
    };

    const response = await fetch(`${API_URL}/productos`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(productoData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'crear producto');
  }
};

/**
 * Actualizar un producto existente
 */
export const updateProducto = async (id, producto) => {
  try {
    if (!id) {
      throw new Error('ID del producto es requerido para actualizar');
    }

    const response = await fetch(`${API_URL}/productos/${id}`, {
      method: 'PUT',
      headers: defaultHeaders,
      body: JSON.stringify({
        ...producto,
        fechaActualizacion: new Date().toISOString()
      }),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `actualizar producto ${id}`);
  }
};

/**
 * Eliminar un producto
 */
export const deleteProducto = async (id) => {
  try {
    if (!id) {
      throw new Error('ID del producto es requerido para eliminar');
    }

    const response = await fetch(`${API_URL}/productos/${id}`, {
      method: 'DELETE',
      headers: defaultHeaders,
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `eliminar producto ${id}`);
  }
};

/**
 * Actualizar stock de un producto
 */
export const updateStock = async (id, nuevoStock) => {
  try {
    if (!id) {
      throw new Error('ID del producto es requerido');
    }

    if (isNaN(Number(nuevoStock)) || Number(nuevoStock) < 0) {
      throw new Error('El stock debe ser un número válido mayor o igual a 0');
    }

    const response = await fetch(`${API_URL}/productos/${id}/stock`, {
      method: 'PATCH',
      headers: defaultHeaders,
      body: JSON.stringify({ stock: Number(nuevoStock) }),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `actualizar stock del producto ${id}`);
  }
};

// ==========================================
// VENTAS
// ==========================================

/**
 * Obtener todas las ventas
 */
export const getVentas = async () => {
  try {
    const response = await fetch(`${API_URL}/ventas`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener ventas');
  }
};

/**
 * Obtener ventas por rango de fechas
 */
export const getVentasByDateRange = async (fechaInicio, fechaFin) => {
  try {
    const params = new URLSearchParams({
      fechaInicio,
      fechaFin
    });

    const response = await fetch(`${API_URL}/ventas/rango?${params}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener ventas por rango de fechas');
  }
};

/**
 * Crear una nueva venta
 */
export const addVenta = async (venta) => {
  try {
    // Validar datos requeridos
    if (!venta.cliente || !venta.producto || !venta.total) {
      throw new Error('Cliente, producto y total son campos obligatorios');
    }

    if (isNaN(Number(venta.total)) || Number(venta.total) <= 0) {
      throw new Error('El total debe ser un número válido mayor a 0');
    }

    const ventaData = {
      cliente: venta.cliente.trim(),
      producto: venta.producto.trim(),
      total: Number(venta.total),
      fecha: venta.fecha || new Date().toISOString().split('T')[0],
      fechaCreacion: new Date().toISOString(),
      clienteId: venta.clienteId || null,
      productoId: venta.productoId || null,
      cantidad: venta.cantidad || 1,
      descuento: venta.descuento || 0,
      metodoPago: venta.metodoPago || 'Efectivo',
      notas: venta.notas || ''
    };

    const response = await fetch(`${API_URL}/ventas`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(ventaData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'crear venta');
  }
};

/**
 * Obtener venta por ID
 */
export const getVentaById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/ventas/${id}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `obtener venta ${id}`);
  }
};

/**
 * Actualizar una venta
 */
export const updateVenta = async (id, venta) => {
  try {
    if (!id) {
      throw new Error('ID de la venta es requerido para actualizar');
    }

    const response = await fetch(`${API_URL}/ventas/${id}`, {
      method: 'PUT',
      headers: defaultHeaders,
      body: JSON.stringify({
        ...venta,
        fechaActualizacion: new Date().toISOString()
      }),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `actualizar venta ${id}`);
  }
};

/**
 * Eliminar una venta
 */
export const deleteVenta = async (id) => {
  try {
    if (!id) {
      throw new Error('ID de la venta es requerido para eliminar');
    }

    const response = await fetch(`${API_URL}/ventas/${id}`, {
      method: 'DELETE',
      headers: defaultHeaders,
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, `eliminar venta ${id}`);
  }
};

// ==========================================
// USUARIOS (AUTENTICACIÓN)
// ==========================================

/**
 * Registrar un nuevo usuario
 */
export const registerUsuario = async (usuario) => {
  try {
    // Validar datos requeridos
    if (!usuario.nombre || !usuario.correo || !usuario.password) {
      throw new Error('Nombre, correo y contraseña son campos obligatorios');
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(usuario.correo)) {
      throw new Error('El formato del correo no es válido');
    }

    // Validar longitud de contraseña
    if (usuario.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    const usuarioData = {
      nombre: usuario.nombre.trim(),
      correo: usuario.correo.trim().toLowerCase(),
      password: usuario.password,
      telefono: usuario.telefono || '',
      empresa: usuario.empresa || '',
      fechaRegistro: new Date().toISOString(),
      activo: true
    };

    const response = await fetch(`${API_URL}/usuarios/register`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(usuarioData),
    });

    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'registrar usuario');
  }
};

/**
 * Iniciar sesión
 */
export const loginUsuario = async ({ correo, password }) => {
  try {
    if (!correo || !password) {
      throw new Error('Correo y contraseña son campos obligatorios');
    }

    const loginData = {
      correo: correo.trim().toLowerCase(),
      password: password
    };

    const response = await fetch(`${API_URL}/usuarios/login`, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(loginData),
    });

    const result = await handleResponse(response);
    
    // Guardar token en localStorage si viene en la respuesta
    if (result.token) {
      localStorage.setItem('authToken', result.token);
      localStorage.setItem('userData', JSON.stringify(result.usuario));
    }

    return result;
  } catch (error) {
    throw handleNetworkError(error, 'iniciar sesión');
  }
};

/**
 * Cerrar sesión
 */
export const logoutUsuario = () => {
  try {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    return { success: true, message: 'Sesión cerrada correctamente' };
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    throw new Error('Error al cerrar sesión');
  }
};

/**
 * Obtener datos del usuario actual
 */
export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('userData');
    const token = localStorage.getItem('authToken');
    
    if (!userData || !token) {
      return null;
    }

    return {
      usuario: JSON.parse(userData),
      token: token
    };
  } catch (error) {
    console.error('Error al obtener usuario actual:', error);
    return null;
  }
};

/**
 * Verificar si el usuario está autenticado
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('authToken');
  return !!token;
};

// ==========================================
// REPORTES Y ESTADÍSTICAS
// ==========================================

/**
 * Obtener estadísticas del dashboard
 */
export const getEstadisticas = async () => {
  try {
    const response = await fetch(`${API_URL}/estadisticas`, {
      method: 'GET',
      headers: {
        ...defaultHeaders,
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener estadísticas');
  }
};

/**
 * Obtener reporte de ventas
 */
export const getReporteVentas = async (periodo = '30d') => {
  try {
    const response = await fetch(`${API_URL}/reportes/ventas?periodo=${periodo}`, {
      method: 'GET',
      headers: {
        ...defaultHeaders,
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener reporte de ventas');
  }
};

/**
 * Obtener productos con bajo stock
 */
export const getProductosBajoStock = async (limite = 5) => {
  try {
    const response = await fetch(`${API_URL}/productos/bajo-stock?limite=${limite}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener productos con bajo stock');
  }
};

/**
 * Obtener mejores clientes
 */
export const getMejoresClientes = async (limite = 10) => {
  try {
    const response = await fetch(`${API_URL}/clientes/mejores?limite=${limite}`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener mejores clientes');
  }
};

// ==========================================
// FUNCIONES DE UTILIDAD
// ==========================================

/**
 * Verificar conexión con el servidor
 */
export const checkServerConnection = async () => {
  try {
    const response = await fetch(`${API_URL}/health`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return response.ok;
  } catch (error) {
    console.error('Error de conexión con el servidor:', error);
    return false;
  }
};

/**
 * Obtener configuración de la aplicación
 */
export const getConfiguracion = async () => {
  try {
    const response = await fetch(`${API_URL}/config`, {
      method: 'GET',
      headers: defaultHeaders,
    });
    return await handleResponse(response);
  } catch (error) {
    throw handleNetworkError(error, 'obtener configuración');
  }
};

// Exportar configuración por defecto
export { API_URL };

// Exportar todas las funciones agrupadas por categoría
export const clientesAPI = {
  getClientes,
  getClienteById,
  addCliente,
  updateCliente,
  deleteCliente,
  getMejoresClientes
};

export const productosAPI = {
  getProductos,
  getProductoById,
  addProducto,
  updateProducto,
  deleteProducto,
  updateStock,
  getProductosBajoStock
};

export const ventasAPI = {
  getVentas,
  getVentasByDateRange,
  addVenta,
  getVentaById,
  updateVenta,
  deleteVenta,
  getReporteVentas
};

export const authAPI = {
  registerUsuario,
  loginUsuario,
  logoutUsuario,
  getCurrentUser,
  isAuthenticated
};

export const utilsAPI = {
  checkServerConnection,
  getConfiguracion,
  getEstadisticas
};