import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import Login from './Login';
import Register from './Register';
import { Box, Typography, Paper, Grid, Button, Avatar, Stack, Divider, IconButton, Chip } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PeopleIcon from '@mui/icons-material/People';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SecurityIcon from '@mui/icons-material/Security';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import logo from './logo.png';

const testimonios = [
  {
    nombre: 'María López',
    cargo: 'Gerente de Ventas',
    empresa: 'Comercializadora Nova',
    mensaje: 'Desde que usamos este sistema, nuestro equipo es más productivo y los clientes están más felices.',
    foto: 'https://randomuser.me/api/portraits/women/44.jpg',
    rating: 5
  },
  {
    nombre: 'Carlos Pérez',
    cargo: 'CEO',
    empresa: 'Distribuciones Pérez',
    mensaje: 'La plataforma es intuitiva, rápida y el soporte es excelente. ¡Recomendado 100%!',
    foto: 'https://randomuser.me/api/portraits/men/32.jpg',
    rating: 5
  },
  {
    nombre: 'Ana Torres',
    cargo: 'Administradora',
    empresa: 'Soluciones Integrales',
    mensaje: 'Me encanta la facilidad para generar reportes y el diseño tan profesional.',
    foto: 'https://randomuser.me/api/portraits/women/68.jpg',
    rating: 5
  }
];

const features = [
  {
    icon: <StorefrontIcon sx={{ fontSize: 50, color: '#fff' }} />,
    title: 'Ventas Inteligentes',
    desc: 'Gestiona tus ventas de forma ágil y visualiza el crecimiento de tu negocio en tiempo real.',
    color: '#00bcd4',
    benefits: ['Reportes en tiempo real', 'Dashboard intuitivo', 'Análisis predictivo']
  },
  {
    icon: <PeopleIcon sx={{ fontSize: 50, color: '#fff' }} />,
    title: 'Clientes Felices',
    desc: 'Conoce a tus clientes, mejora la atención y fidelízalos con herramientas personalizadas.',
    color: '#3949ab',
    benefits: ['CRM integrado', 'Historial completo', 'Comunicación directa']
  },
  {
    icon: <Inventory2Icon sx={{ fontSize: 50, color: '#fff' }} />,
    title: 'Inventario al Día',
    desc: 'Controla tu stock y recibe alertas para que nunca falte lo que tus clientes buscan.',
    color: '#ff6b35',
    benefits: ['Alertas automáticas', 'Control de stock', 'Predicción de demanda']
  }
];

const extraFeatures = [
  {
    icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
    title: 'Crecimiento Garantizado',
    desc: 'Aumenta tus ventas hasta un 40% con nuestras herramientas de análisis.',
    color: '#4caf50'
  },
  {
    icon: <SecurityIcon sx={{ fontSize: 40, color: '#e91e63' }} />,
    title: 'Seguridad Total',
    desc: 'Tus datos están protegidos con encriptación de nivel bancario.',
    color: '#e91e63'
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 40, color: '#9c27b0' }} />,
    title: 'Soporte 24/7',
    desc: 'Nuestro equipo está disponible cuando lo necesites.',
    color: '#9c27b0'
  }
];

const partners = [
  { src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg', alt: 'Microsoft' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg', alt: 'React' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png', alt: 'Express' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg', alt: 'MongoDB' }
];

const Dashboard = ({ clientesCount, productosCount, onLogin, onRegister }) => {
  const [openLogin, setOpenLogin] = useState(false);
  const [openRegister, setOpenRegister] = useState(false);

  React.useEffect(() => {
    window.openLoginModal = () => setOpenLogin(true);
    window.openRegisterModal = () => setOpenRegister(true);
  }, []);

  const handleLogin = (...args) => {
    setOpenLogin(false);
    onLogin && onLogin(...args);
  };
  
  const handleRegister = (...args) => {
    setOpenRegister(false);
    onRegister && onRegister(...args);
  };

  const scrollToFeatures = () => {
    const el = document.getElementById('features-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Modales mejorados */}
      <Dialog 
        open={openLogin} 
        onClose={() => setOpenLogin(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }
        }}
      >
        <Login onLogin={handleLogin} />
      </Dialog>
      
      <Dialog 
        open={openRegister} 
        onClose={() => setOpenRegister(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: { borderRadius: 4, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }
        }}
      >
        <Register onRegister={handleRegister} />
      </Dialog>

      <Box sx={{
        mt: 0,
        minHeight: '100vh',
        minWidth: '100vw',
        width: '100vw',
        pb: 12,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        boxSizing: 'border-box'
      }}>

        {/* Partículas de fondo animadas */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 2px, transparent 2px),
            radial-gradient(circle at 80% 70%, rgba(255,255,255,0.08) 1px, transparent 1px),
            radial-gradient(circle at 60% 20%, rgba(0,188,212,0.1) 3px, transparent 3px)
          `,
          backgroundSize: '200px 200px, 150px 150px, 300px 300px',
          animation: 'float 20s ease-in-out infinite',
          zIndex: 0
        }} />

        {/* Hero Section Mejorado */}
        <Box sx={{
          background: 'linear-gradient(135deg, rgba(35,39,47,0.95) 0%, rgba(57,73,171,0.9) 100%)',
          backdropFilter: 'blur(10px)',
          color: 'white',
          py: { xs: 6, md: 10 },
          px: { xs: 2, sm: 4, md: 8 },
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
          borderRadius: { xs: 0, md: '0 0 50px 50px' },
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          overflow: 'hidden'
        }}>
          
          {/* Nuevo badge de confianza */}
          <Chip 
            label="🚀 Más de 1000+ empresas nos eligen" 
            sx={{ 
              mb: 3, 
              bgcolor: 'rgba(0,188,212,0.2)', 
              color: '#00bcd4', 
              fontWeight: 600,
              fontSize: 14,
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0,188,212,0.3)'
            }} 
          />

          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', lg: 'row' }, 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: 6,
            maxWidth: 1200,
            mx: 'auto'
          }}>
            
            {/* Logo mejorado */}
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
              <Box sx={{ 
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: -20,
                  background: 'linear-gradient(45deg, #00bcd4, #3949ab, #ff6b35)',
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  opacity: 0.6,
                  zIndex: -1
                }
              }}>
                <img 
                  src={logo} 
                  alt="Logo Sistema de Ventas" 
                  style={{ 
                    width: 280, 
                    borderRadius: 30, 
                    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                    transform: 'perspective(1000px) rotateY(-5deg)',
                    transition: 'transform 0.3s ease',
                  }} 
                />
              </Box>
            </Box>
            
            {/* Contenido del hero */}
            <Box sx={{ flex: 2, textAlign: { xs: 'center', lg: 'left' }, maxWidth: 600 }}>
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 900,
                  mb: 2,
                  background: 'linear-gradient(45deg, #fff 30%, #00bcd4 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                  lineHeight: 1.1,
                  textShadow: '0 0 30px rgba(255,255,255,0.3)',
                }}
              >
                Transforma tu Negocio Hoy
              </Typography>
              
              <Typography
                variant="h4"
                sx={{
                  mb: 3,
                  fontWeight: 400,
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: { xs: '1.5rem', sm: '2rem', md: '2.2rem' },
                  lineHeight: 1.3,
                }}
              >
                La plataforma que hace crecer empresas reales
              </Typography>

              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                mb: 4, 
                justifyContent: { xs: 'center', lg: 'flex-start' },
                flexWrap: 'wrap'
              }}>
                {['✓ Setup en 5 minutos', '✓ Soporte 24/7', '✓ Sin pagos ocultos'].map((item, i) => (
                  <Chip 
                    key={i}
                    label={item} 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.1)', 
                      color: '#fff', 
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.2)'
                    }} 
                  />
                ))}
              </Box>

              <Box sx={{ 
                display: 'flex', 
                gap: 3, 
                flexDirection: { xs: 'column', sm: 'row' }, 
                justifyContent: { xs: 'center', lg: 'flex-start' },
                alignItems: 'center'
              }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<RocketLaunchIcon />}
                  onClick={() => setOpenRegister(true)}
                  sx={{
                    background: 'linear-gradient(45deg, #00bcd4 30%, #3949ab 90%)',
                    color: '#fff',
                    fontWeight: 700,
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    borderRadius: 3,
                    textTransform: 'none',
                    boxShadow: '0 10px 30px rgba(0,188,212,0.4)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-2px) scale(1.05)',
                      boxShadow: '0 20px 40px rgba(0,188,212,0.6)',
                    }
                  }}
                >
                  Comenzar Gratis
                </Button>
                
                <Button
                  variant="outlined"
                  size="large"
                  onClick={scrollToFeatures}
                  endIcon={<KeyboardArrowDownIcon />}
                  sx={{
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.3)',
                    fontWeight: 600,
                    px: 4,
                    py: 2,
                    fontSize: '1rem',
                    borderRadius: 3,
                    textTransform: 'none',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(255,255,255,0.1)',
                      borderColor: '#00bcd4',
                      color: '#00bcd4',
                      transform: 'translateY(-1px)',
                    }
                  }}
                >
                  Ver Características
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Estadísticas destacadas */}
        <Box sx={{ 
          py: 6, 
          px: { xs: 2, md: 4 },
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          zIndex: 1
        }}>
          <Grid container spacing={4} justifyContent="center" maxWidth={1000} mx="auto">
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" fontWeight={900} color="#3949ab" mb={1}>
                  {clientesCount}+
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Clientes Activos
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" fontWeight={900} color="#00bcd4" mb={1}>
                  {productosCount}+
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Productos Gestionados
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h2" fontWeight={900} color="#ff6b35" mb={1}>
                  99.9%
                </Typography>
                <Typography variant="h6" color="text.secondary">
                  Tiempo de Actividad
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Features Section Mejorado */}
        <Box id="features-section" sx={{ py: 8, px: { xs: 2, md: 4 }, position: 'relative', zIndex: 1 }}>
          <Typography 
            variant="h3" 
            textAlign="center" 
            fontWeight={800} 
            mb={2}
            sx={{
              background: 'linear-gradient(45deg, #3949ab 30%, #00bcd4 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Características Principales
          </Typography>
          <Typography variant="h6" textAlign="center" mb={6} color="rgba(255,255,255,0.8)" maxWidth={600} mx="auto">
            Todo lo que necesitas para hacer crecer tu negocio en una sola plataforma
          </Typography>

          <Grid container spacing={4} justifyContent="center" maxWidth={1200} mx="auto">
            {features.map((feature, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper elevation={0} sx={{
                  height: '100%',
                  background: `linear-gradient(135deg, ${feature.color} 0%, ${feature.color}dd 100%)`,
                  color: 'white',
                  p: 4,
                  borderRadius: 4,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  '&:hover': {
                    transform: 'translateY(-10px) scale(1.02)',
                    boxShadow: `0 20px 60px ${feature.color}44`,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -50,
                    right: -50,
                    width: 100,
                    height: 100,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    transition: 'transform 0.3s ease',
                  },
                  '&:hover::before': {
                    transform: 'scale(1.5)',
                  }
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.2)',
                    mb: 3,
                    backdropFilter: 'blur(10px)'
                  }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h5" fontWeight={700} mb={2}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body1" mb={3} sx={{ opacity: 0.9 }}>
                    {feature.desc}
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {feature.benefits.map((benefit, idx) => (
                      <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CheckCircleOutlineIcon sx={{ fontSize: 16 }} />
                        <Typography variant="body2" sx={{ opacity: 0.9 }}>
                          {benefit}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Características adicionales */}
        <Box sx={{ py: 6, px: { xs: 2, md: 4 } }}>
          <Grid container spacing={3} justifyContent="center" maxWidth={1000} mx="auto">
            {extraFeatures.map((feature, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Paper elevation={0} sx={{
                  p: 3,
                  height: '100%',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 3,
                  border: '1px solid rgba(255,255,255,0.2)',
                  textAlign: 'center',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-5px)',
                  }
                }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={600} mb={1} color="white">
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.8)">
                    {feature.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Proceso mejorado */}
        <Box sx={{ 
          py: 8, 
          px: { xs: 2, md: 4 },
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          position: 'relative'
        }}>
          <Typography variant="h3" textAlign="center" fontWeight={800} mb={2} color="white">
            ¿Cómo empezar?
          </Typography>
          <Typography variant="h6" textAlign="center" mb={6} color="rgba(255,255,255,0.7)" maxWidth={500} mx="auto">
            Tres pasos simples para revolucionar tu negocio
          </Typography>

          <Box sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            maxWidth: 1000,
            mx: 'auto',
            alignItems: 'center'
          }}>
            {[
              { num: '1', title: 'Regístrate Gratis', desc: 'Crea tu cuenta en menos de 2 minutos', color: '#00bcd4' },
              { num: '2', title: 'Configura tu Negocio', desc: 'Agrega productos y clientes fácilmente', color: '#3949ab' },
              { num: '3', title: '¡Comienza a Vender!', desc: 'Disfruta el crecimiento de tu empresa', color: '#ff6b35' }
            ].map((step, i) => (
              <Box key={i} sx={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                <Box sx={{
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${step.color} 0%, ${step.color}aa 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 3,
                  boxShadow: `0 10px 30px ${step.color}44`,
                  border: '3px solid rgba(255,255,255,0.2)',
                  position: 'relative',
                  '&::after': i < 2 ? {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    left: '100%',
                    width: { xs: 0, md: 100 },
                    height: 2,
                    background: `linear-gradient(90deg, ${step.color} 0%, transparent 100%)`,
                    transform: 'translateY(-50%)',
                    display: { xs: 'none', md: 'block' }
                  } : {}
                }}>
                  <Typography variant="h3" fontWeight={900} color="white">
                    {step.num}
                  </Typography>
                </Box>
                <Typography variant="h5" fontWeight={700} mb={1} color="white">
                  {step.title}
                </Typography>
                <Typography variant="body1" color="rgba(255,255,255,0.8)">
                  {step.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Testimonios mejorados */}
        <Box sx={{ py: 8, px: { xs: 2, md: 4 } }}>
          <Typography variant="h3" textAlign="center" fontWeight={800} mb={2} color="white">
            Historias de Éxito
          </Typography>
          <Typography variant="h6" textAlign="center" mb={6} color="rgba(255,255,255,0.7)" maxWidth={500} mx="auto">
            Descubre cómo nuestros clientes han transformado sus negocios
          </Typography>

          <Grid container spacing={4} justifyContent="center" maxWidth={1200} mx="auto">
            {testimonios.map((testimonio, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Paper elevation={0} sx={{
                  p: 4,
                  height: '100%',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(20px)',
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.2)',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    background: 'rgba(255,255,255,0.15)',
                    transform: 'translateY(-5px) scale(1.02)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                  }
                }}>
                  <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Avatar 
                      src={testimonio.foto} 
                      sx={{ 
                        width: 80, 
                        height: 80, 
                        mx: 'auto', 
                        mb: 2,
                        border: '3px solid rgba(255,255,255,0.3)',
                        boxShadow: '0 5px 20px rgba(0,0,0,0.2)'
                      }} 
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5, mb: 2 }}>
                      {[...Array(testimonio.rating)].map((_, idx) => (
                        <Box key={idx} sx={{ color: '#ffd700', fontSize: 20 }}>★</Box>
                      ))}
                    </Box>
                  </Box>
                  <Typography 
                    variant="body1" 
                    sx={{ 
                      fontStyle: 'italic', 
                      color: 'rgba(255,255,255,0.9)',
                      mb: 3,
                      fontSize: '1.1rem',
                      lineHeight: 1.6
                    }}
                  >
                    "{testimonio.mensaje}"
                  </Typography>
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" fontWeight={700} color="white">
                      {testimonio.nombre}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.7)">
                      {testimonio.cargo} - {testimonio.empresa}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Partners */}
        <Box sx={{ 
          py: 6, 
          px: { xs: 2, md: 4 },
          background: 'rgba(0,0,0,0.2)',
          backdropFilter: 'blur(10px)'
        }}>
          <Typography variant="h5" textAlign="center" fontWeight={600} color="rgba(255,255,255,0.8)" mb={4}>
            Tecnología de confianza
          </Typography>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: { xs: 3, md: 6 }, 
            flexWrap: 'wrap',
            alignItems: 'center'
          }}>
            {partners.map((partner, i) => (
              <Box key={i} sx={{
                p: 2,
                borderRadius: 2,
                background: 'rgba(255,255,255,0.1)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255,255,255,0.2)',
                  transform: 'translateY(-2px)'
                }
              }}>
                <img 
                  src={partner.src} 
                  alt={partner.alt} 
                  style={{ 
                    height: 40, 
                    filter: 'brightness(0) invert(1)',
                    opacity: 0.8
                  }} 
                />
              </Box>
            ))}
          </Box>
        </Box>

        {/* CTA Final Mejorado */}
        <Box sx={{
          py: { xs: 6, md: 10 },
          px: { xs: 2, md: 4 },
          textAlign: 'center',
          position: 'relative',
          background: 'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(57,73,171,0.6) 100%)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: { xs: 0, md: 6 },
          mx: { xs: 0, md: 4 },
          mb: 4,
          overflow: 'hidden'
        }}>
          
          {/* Efectos de partículas decorativas */}
          <Box sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: `
              radial-gradient(circle at 10% 20%, rgba(0,188,212,0.3) 0%, transparent 50%),
              radial-gradient(circle at 90% 80%, rgba(255,107,53,0.3) 0%, transparent 50%)
            `,
            zIndex: 0
          }} />

          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Chip 
              label="🎯 ¡Oferta Limitada!" 
              sx={{ 
                mb: 3, 
                bgcolor: 'rgba(255,107,53,0.2)', 
                color: '#ff6b35', 
                fontWeight: 700,
                fontSize: 16,
                py: 1,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,107,53,0.3)',
                animation: 'pulse 2s ease-in-out infinite'
              }} 
            />

            <Typography 
              variant="h2" 
              fontWeight={900} 
              mb={3}
              sx={{
                background: 'linear-gradient(45deg, #fff 20%, #00bcd4 40%, #ff6b35 60%, #fff 80%)',
                backgroundSize: '200% auto',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'shimmer 3s ease-in-out infinite',
                fontSize: { xs: '2.5rem', md: '4rem' }
              }}
            >
              ¿Listo para el Cambio?
            </Typography>
            
            <Typography 
              variant="h5" 
              mb={4} 
              color="rgba(255,255,255,0.9)"
              maxWidth={600}
              mx="auto"
              sx={{ lineHeight: 1.4 }}
            >
              Únete a miles de empresarios que ya están creciendo con nosotros
            </Typography>

            <Box sx={{ 
              display: 'flex', 
              gap: 3, 
              justifyContent: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              mb: 4
            }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<RocketLaunchIcon />}
                onClick={() => setOpenRegister(true)}
                sx={{
                  background: 'linear-gradient(45deg, #00bcd4 30%, #3949ab 90%)',
                  color: '#fff',
                  fontWeight: 800,
                  px: 6,
                  py: 3,
                  fontSize: '1.3rem',
                  borderRadius: 4,
                  textTransform: 'none',
                  boxShadow: '0 15px 40px rgba(0,188,212,0.4)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                    transition: 'left 0.5s',
                  },
                  '&:hover': {
                    transform: 'translateY(-3px) scale(1.05)',
                    boxShadow: '0 25px 50px rgba(0,188,212,0.6)',
                  },
                  '&:hover::before': {
                    left: '100%'
                  }
                }}
              >
                Comenzar Ahora - ¡GRATIS!
              </Button>
              
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="rgba(255,255,255,0.7)" mb={0.5}>
                  Sin tarjeta de crédito • Setup instantáneo
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
                  {[...Array(5)].map((_, i) => (
                    <Box key={i} sx={{ color: '#ffd700', fontSize: 18 }}>★</Box>
                  ))}
                  <Typography variant="body2" color="rgba(255,255,255,0.8)" ml={1}>
                    4.9/5 (1,000+ reseñas)
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Typography variant="h6" color="rgba(255,255,255,0.8)">
              🔥 Más de 500 empresas se registraron esta semana
            </Typography>
          </Box>
        </Box>

        {/* Footer mejorado */}
        <Box component="footer" sx={{
          position: 'fixed',
          left: 0,
          bottom: 0,
          width: '100%',
          background: 'linear-gradient(90deg, rgba(35,39,47,0.98) 0%, rgba(57,73,171,0.98) 100%)',
          backdropFilter: 'blur(20px)',
          color: 'white',
          py: 2,
          textAlign: 'center',
          zIndex: 1000,
          boxShadow: '0 -10px 30px rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderWidth: '1px 0 0 0'
        }}>
          <Typography 
            variant="body2" 
            sx={{
              fontWeight: 500,
              fontSize: 16,
              background: 'linear-gradient(45deg, #fff 30%, #00bcd4 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            © {new Date().getFullYear()} Sistema de Ventas • Transformando negocios desde el corazón 💙
          </Typography>
        </Box>

        {/* Estilos CSS para animaciones */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(30px, -30px) rotate(120deg); }
            66% { transform: translate(-20px, 20px) rotate(240deg); }
          }
          
          @keyframes shimmer {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          
          @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
        `}</style>

      </Box>
    </>
  );
}

export default Dashboard;