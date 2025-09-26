import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  TextField, 
  Typography, 
  Paper, 
  Alert,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
  Chip,
  Link
} from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { registerUsuario } from '../services/api';

const Register = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }));
    if (error) setError('');
  };

  const validateForm = () => {
    if (!formData.nombre.trim()) {
      setError('El nombre es obligatorio');
      return false;
    }
    if (formData.nombre.trim().length < 2) {
      setError('El nombre debe tener al menos 2 caracteres');
      return false;
    }
    if (!formData.email.trim()) {
      setError('El correo electrónico es obligatorio');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Por favor ingresa un correo electrónico válido');
      return false;
    }
    if (!formData.password) {
      setError('La contraseña es obligatoria');
      return false;
    }
    if (formData.password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return false;
    }
    if (!formData.confirmPassword) {
      setError('Por favor confirma tu contraseña');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setError('');

    try {
      const result = await registerUsuario({ 
        nombre: formData.nombre.trim(), 
        correo: formData.email.trim(), 
        password: formData.password 
      });

      if (result.error) {
        setError(result.error);
      } else {
        console.log('Registro exitoso:', result);
        onRegister && onRegister(result);
      }
    } catch (error) {
      console.error('Error en registro:', error);
      setError('Error de conexión. Por favor intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    const password = formData.password;
    if (password.length === 0) return { strength: 0, text: '', color: '' };
    if (password.length < 6) return { strength: 1, text: 'Muy débil', color: '#f44336' };
    if (password.length < 8) return { strength: 2, text: 'Débil', color: '#ff9800' };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { strength: 4, text: 'Fuerte', color: '#4caf50' };
    }
    return { strength: 3, text: 'Media', color: '#ffeb3b' };
  };

  const passwordStrength = getPasswordStrength();

  return (
    <Box sx={{ p: { xs: 2, sm: 4 }, maxWidth: 480, mx: 'auto' }}>
      <Paper 
        elevation={0} 
        sx={{ 
          p: { xs: 3, sm: 4 },
          borderRadius: 3,
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}
      >
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Box sx={{
              p: 2,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #00bcd4 0%, #3949ab 100%)',
              boxShadow: '0 8px 32px rgba(0, 188, 212, 0.3)'
            }}>
              <StorefrontIcon sx={{ fontSize: 40, color: 'white' }} />
            </Box>
          </Box>

          <Chip 
            label="Gratis para siempre" 
            size="small"
            sx={{ 
              mb: 2, 
              bgcolor: 'rgba(76, 175, 80, 0.1)', 
              color: '#4caf50', 
              fontWeight: 600,
              border: '1px solid rgba(76, 175, 80, 0.3)'
            }} 
          />

          <Typography 
            variant="h4" 
            fontWeight={700}
            sx={{
              background: 'linear-gradient(45deg, #00bcd4 30%, #3949ab 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1
            }}
          >
            Crea tu Cuenta
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Únete a miles de empresarios exitosos
          </Typography>
        </Box>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Nombre */}
          <TextField
            label="Nombre Completo"
            fullWidth
            margin="normal"
            value={formData.nombre}
            onChange={handleChange('nombre')}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          {/* Email */}
          <TextField
            label="Correo Electrónico"
            type="email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange('email')}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" />
                </InputAdornment>
              ),
            }}
          />

          {/* Password */}
          <TextField
            label="Contraseña"
            type={showPassword ? 'text' : 'password'}
            fullWidth
            margin="normal"
            value={formData.password}
            onChange={handleChange('password')}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    disabled={loading}
                  >
                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Barra de seguridad */}
          {formData.password && (
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  Seguridad:
                </Typography>
                <Typography 
                  variant="caption" 
                  sx={{ color: passwordStrength.color, fontWeight: 600 }}
                >
                  {passwordStrength.text}
                </Typography>
              </Box>
              <Box sx={{ width: '100%', height: 4, bgcolor: '#e0e0e0', borderRadius: 2 }}>
                <Box sx={{
                  width: `${(passwordStrength.strength / 4) * 100}%`,
                  height: '100%',
                  bgcolor: passwordStrength.color,
                  borderRadius: 2,
                  transition: 'all 0.3s ease'
                }} />
              </Box>
            </Box>
          )}

          {/* Confirm Password */}
          <TextField
            label="Confirmar Contraseña"
            type={showConfirmPassword ? 'text' : 'password'}
            fullWidth
            margin="normal"
            value={formData.confirmPassword}
            onChange={handleChange('confirmPassword')}
            disabled={loading}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                    disabled={loading}
                  >
                    {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          {/* Validación visual */}
          {formData.confirmPassword && (
            <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              {formData.password === formData.confirmPassword ? (
                <>
                  <CheckCircleIcon sx={{ color: '#4caf50', fontSize: 16 }} />
                  <Typography variant="caption" sx={{ color: '#4caf50' }}>
                    Las contraseñas coinciden
                  </Typography>
                </>
              ) : (
                <Typography variant="caption" color="error">
                  Las contraseñas no coinciden
                </Typography>
              )}
            </Box>
          )}

          {/* Error */}
          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Botón */}
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AppRegistrationIcon />}
          >
            {loading ? 'Creando cuenta...' : 'Crear Cuenta Gratis'}
          </Button>
        </form>

        {/* Footer */}
        <Divider sx={{ my: 3 }}>
          <Typography variant="body2" color="text.secondary">o</Typography>
        </Divider>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            ¿Ya tienes una cuenta?{' '}
            <Link href="/login" underline="hover" sx={{ fontWeight: 600, color: '#3949ab' }}>
              Inicia sesión
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};


export default Register;
