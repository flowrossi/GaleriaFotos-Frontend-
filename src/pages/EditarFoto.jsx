import React, { useState } from 'react'
import { Box, TextField, Button, Card, CardContent, AppBar, Toolbar, Typography, Alert, CircularProgress } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import SaveIcon from '@mui/icons-material/Save'
import { NavLink, useParams, useNavigate } from 'react-router-dom'
import '../styles/EditarFoto.css'

export const EditarFoto = ({ fotos, actualizarFoto }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  // Buscar la foto a editar
  const fotoActual = fotos.find(f => String(f._id) === String(id))
  
  const [formData, setFormData] = useState({
    titulo: fotoActual?.titulo || '',
    descripcion: fotoActual?.descripcion || '',
    imagen: fotoActual?.imagen || ''
  })
  const [preview, setPreview] = useState(fotoActual?.imagen || null)
  const [loading, setLoading] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImagenChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validar tamaño de archivo (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMensaje({ tipo: 'error', texto: 'El archivo es demasiado grande (máximo 5MB)' })
        return
      }
      
      // Validar tipo de archivo
      if (!file.type.startsWith('image/')) {
        setMensaje({ tipo: 'error', texto: 'El archivo debe ser una imagen' })
        return
      }

      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imagen: reader.result
        }))
        setPreview(reader.result)
        console.log('Imagen cargada, tamaño:', reader.result.length)
      }
      reader.onerror = () => {
        setMensaje({ tipo: 'error', texto: 'Error al leer el archivo' })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.titulo || !formData.descripcion) {
      setMensaje({ tipo: 'error', texto: 'Por favor completa todos los campos' })
      return
    }

    setLoading(true)
    try {
      console.log('Enviando actualización:', {
        titulo: formData.titulo,
        descripcion: formData.descripcion,
        imagenSize: formData.imagen.length
      })
      
      await actualizarFoto(id, formData)
      
      setMensaje({ tipo: 'success', texto: '¡Foto actualizada correctamente!' })
      console.log('Foto actualizada exitosamente, redirigiendo...')
      
      setTimeout(() => {
        navigate('/')
      }, 1500)
    } catch (error) {
      console.error('Error completo:', error)
      setMensaje({ 
        tipo: 'error', 
        texto: `Error al actualizar la foto: ${error.message || 'Intenta nuevamente'}` 
      })
      setLoading(false)
    }
  }

  if (!fotoActual) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Typography variant="h5" sx={{ color: '#d32f2f' }}>
          Foto no encontrada
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
      <AppBar position="sticky" sx={{ background: '#ffffff', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        <Toolbar sx={{ padding: '1rem 2rem' }}>
          <NavLink to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <Button sx={{ color: '#333', fontWeight: 600, textTransform: 'none', fontSize: '1rem' }} startIcon={<ArrowBackIcon />}>
              Volver
            </Button>
          </NavLink>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, fontSize: '1.8rem', color: '#333', ml: 2, letterSpacing: '-0.5px' }}>
            ✏️ Editar Foto
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
        <Card sx={{ width: '100%', maxWidth: 600, border: '1px solid #e0e0e0', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
          <CardContent sx={{ p: 4 }}>
            {mensaje && (
              <Alert severity={mensaje.tipo} sx={{ mb: 3, borderRadius: '6px' }} onClose={() => setMensaje(null)}>
                {mensaje.texto}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Título de la foto"
                name="titulo"
                value={formData.titulo}
                onChange={handleInputChange}
                margin="normal"
                placeholder="Ej: Atardecer en la playa"
                disabled={loading}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': { borderColor: '#0066cc' },
                    '&.Mui-focused fieldset': { borderColor: '#0066cc' }
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#0066cc' }
                }}
              />

              <TextField
                fullWidth
                label="Descripción"
                name="descripcion"
                value={formData.descripcion}
                onChange={handleInputChange}
                margin="normal"
                multiline
                rows={4}
                placeholder="Describe tu foto..."
                disabled={loading}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': { borderColor: '#0066cc' },
                    '&.Mui-focused fieldset': { borderColor: '#0066cc' }
                  },
                  '& .MuiInputLabel-root.Mui-focused': { color: '#0066cc' }
                }}
              />

              <Box sx={{ my: 3 }}>
                <Button
                  variant="outlined"
                  component="label"
                  fullWidth
                  sx={{ borderColor: '#0066cc', color: '#0066cc', fontWeight: 600, textTransform: 'none', fontSize: '1rem', py: 1.5, mb: 2, '&:hover': { backgroundColor: '#f0f4ff', borderColor: '#0066cc' } }}
                  disabled={loading}
                >
                  Cambiar Imagen (Opcional)
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleImagenChange}
                    disabled={loading}
                  />
                </Button>

                {preview && (
                  <Box sx={{ mt: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                      Vista previa:
                    </Typography>
                    <Box
                      component="img"
                      src={preview}
                      alt="Preview"
                      sx={{
                        maxWidth: '100%',
                        maxHeight: 300,
                        borderRadius: 2,
                        boxShadow: 2
                      }}
                    />
                  </Box>
                )}
              </Box>

              <Button
                type="submit"
                variant="contained"
                fullWidth
                startIcon={<SaveIcon />}
                sx={{
                  py: 1.5,
                  fontSize: '1.1rem',
                  backgroundColor: '#0066cc',
                  color: '#ffffff',
                  fontWeight: 600,
                  mt: 2,
                  textTransform: 'none',
                  '&:hover': { backgroundColor: '#0052a3' }
                }}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Guardar Cambios'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Box>
  )
}
