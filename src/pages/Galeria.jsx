import React, { useState } from 'react'
import { Box, Grid, Card, CardMedia, CardActions, IconButton, Modal, Button, AppBar, Toolbar, Typography } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import AddIcon from '@mui/icons-material/Add'
import RefreshIcon from '@mui/icons-material/Refresh'
import { NavLink } from 'react-router-dom'
import '../styles/Galeria.css'

export const Galeria = ({ fotos, eliminarFoto, refrescarFotos }) => {
  const [fotoSeleccionada, setFotoSeleccionada] = useState(null)
  const [openModal, setOpenModal] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const handleAbrirFoto = (foto) => {
    setFotoSeleccionada(foto)
    setOpenModal(true)
  }

  const handleCerrarModal = () => {
    setOpenModal(false)
    setFotoSeleccionada(null)
  }

  const handleEliminar = (id) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta foto?')) {
      eliminarFoto(id)
    }
  }

  const handleRefrescar = async () => {
    setRefreshing(true)
    try {
      if (refrescarFotos) {
        await refrescarFotos()
      }
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#ffffff' }}>
      <AppBar position="sticky" sx={{ background: '#ffffff', boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)' }}>
        <Toolbar sx={{ padding: '1rem 2rem' }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, fontSize: '1.8rem', color: '#333', letterSpacing: '-0.5px' }}>
            📸 Mi Galería de Fotos
          </Typography>
          <IconButton
            color="inherit"
            onClick={handleRefrescar}
            disabled={refreshing}
            sx={{ mr: 1, color: '#333' }}
          >
            <RefreshIcon sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none', '@keyframes spin': { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } } }} />
          </IconButton>
          <NavLink to="/subir" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                backgroundColor: '#0066cc',
                color: '#ffffff',
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                '&:hover': { backgroundColor: '#0052a3', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)' }
              }}
            >
              Subir Foto
            </Button>
          </NavLink>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 4, maxWidth: '1200px', margin: '0 auto' }}>
        {fotos.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="textSecondary" sx={{ mb: 2, color: '#666' }}>
              No hay fotos todavía
            </Typography>
            <NavLink to="/subir" style={{ textDecoration: 'none' }}>
              <Button variant="contained" sx={{ backgroundColor: '#0066cc', color: '#ffffff', fontWeight: 600 }} size="large">
                Sube tu primera foto
              </Button>
            </NavLink>
          </Box>
        ) : (
          <Grid container spacing={2} sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {fotos.map((foto) => (
              <Grid item key={foto._id} sx={{ display: 'contents' }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    border: '1px solid #e0e0e0',
                    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.12)',
                      borderColor: '#0066cc'
                    }
                  }}
                  onClick={() => handleAbrirFoto(foto)}
                >
                  <CardMedia
                    component="img"
                    height="280"
                    image={foto.imagen && foto.imagen.length > 0 ? foto.imagen : 'https://via.placeholder.com/280?text=Sin+imagen'}
                    alt={foto.titulo}
                    sx={{ objectFit: 'cover', transition: 'transform 0.3s ease' }}
                    onError={(e) => {
                      console.warn('Error cargando imagen:', foto.titulo)
                      e.target.src = 'https://via.placeholder.com/280?text=Error+imagen'
                    }}
                  />
                  <Box sx={{ p: 1, flexGrow: 1 }}>
                    <Typography variant="h6" component="div" sx={{ fontSize: '1.1rem', fontWeight: 600, color: '#333', wordBreak: 'break-word', lineHeight: 1.4, mb: 0.5 }}>
                      {foto.titulo}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {foto.descripcion}
                    </Typography>
                  </Box>
                  <Box sx={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e0e0e0', gap: '0.5rem' }}>
                    <NavLink to={`/editar/${foto._id}`} style={{ textDecoration: 'none' }}>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                        sx={{ color: '#666', transition: 'all 0.2s ease', '&:hover': { color: '#0066cc', backgroundColor: '#f0f4ff' } }}
                      >
                        <EditIcon />
                      </IconButton>
                    </NavLink>
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEliminar(foto._id)
                      }}
                      sx={{ color: '#666', transition: 'all 0.2s ease', '&:hover': { color: '#d32f2f', backgroundColor: '#ffebee' } }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Modal
        open={openModal}
        onClose={handleCerrarModal}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Box
          sx={{
            position: 'relative',
            maxWidth: '90%',
            maxHeight: '90%',
            outline: 'none'
          }}
        >
          <Box
            component="img"
            src={fotoSeleccionada?.imagen}
            alt={fotoSeleccionada?.titulo}
            sx={{
              width: '100%',
              height: 'auto',
              maxHeight: '80vh',
              objectFit: 'contain',
              borderRadius: '8px'
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 1,
              bgcolor: 'rgba(0, 0, 0, 0.6)',
              p: 1.5,
              borderRadius: '8px'
            }}
          >
            <NavLink to={`/editar/${fotoSeleccionada?._id}`} style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                color="primary"
                size="small"
                startIcon={<EditIcon />}
                onClick={() => {
                  handleCerrarModal()
                }}
              >
                Editar
              </Button>
            </NavLink>
            <Button
              variant="contained"
              color="error"
              size="small"
              startIcon={<DeleteIcon />}
              onClick={() => {
                handleEliminar(fotoSeleccionada?._id)
                handleCerrarModal()
              }}
            >
              Eliminar
            </Button>
            <Button
              variant="contained"
              size="small"
              onClick={handleCerrarModal}
            >
              Cerrar
            </Button>
          </Box>
        </Box>
      </Modal>
    </Box>
  )
}
