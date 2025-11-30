import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Galeria } from './pages/Galeria'
import { SubirFotos } from './pages/SubirFotos'
import { EditarFoto } from './pages/EditarFoto'
import { NotFound } from './NotFound'
import { ConstantesGlobales } from './helpers/ConstantesGlobales'

export const Routing = () => {
  const [fotos, setFotos] = React.useState([])

  const obtenerFotos = async () => {
    try {
      const request = await fetch(ConstantesGlobales.url + 'producto/traerProductos', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const data = await request.json();
      console.log('Fotos obtenidas del servidor:', data)
      if (data.status == 'success') {
        // Transformar productos a formato de galería
        const fotosTransformadas = (data.productos || []).map(producto => ({
          _id: producto._id,
          titulo: producto.nombre || 'Sin título',
          descripcion: producto.descripcion || '',
          imagen: producto.imagen
        }))
        console.log('Fotos transformadas para la galería:', fotosTransformadas)
        setFotos(fotosTransformadas)
      }
    } catch (error) {
      console.error('Error al obtener fotos:', error)
    }
  }

  useEffect(() => {
    obtenerFotos()
  }, [])

  const eliminarFoto = async (id) => {
    try {
      const request = await fetch(ConstantesGlobales.url + 'producto/eliminarProducto/' + id, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      const data = await request.json()
      if (data.status === 'success') {
        setFotos(actual => actual.filter((foto) => String(foto._id) !== String(id)))
      }
    } catch (error) {
      console.error('Error al eliminar foto:', error)
    }
  }

  const agregarFoto = async (formularioData) => {
    try {
      const urlApi = ConstantesGlobales.url + 'producto/agregarProducto'
      console.log('URL del API:', urlApi)
      console.log('¿Backend está en localhost:3000? Verifica en la terminal')
      
      // Adaptar los campos al formato que espera el backend
      const datosProcesados = {
        nombre: formularioData.titulo,
        descripcion: formularioData.descripcion,
        imagenUrl: formularioData.imagen,
        precio: 0
      }
      
      console.log('Intentando conectar a:', urlApi)
      console.log('Datos a enviar:', {
        nombre: datosProcesados.nombre,
        descripcion: datosProcesados.descripcion,
        imagenUrlLength: datosProcesados.imagenUrl.length,
        precio: datosProcesados.precio
      })
      
      const request = await fetch(urlApi, {
        method: 'POST',
        body: JSON.stringify(datosProcesados),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      console.log('Estado de respuesta:', request.status, request.statusText)
      
      if (!request.ok) {
        const errorText = await request.text()
        console.error('Error HTTP completo:', errorText)
        throw new Error(`Error HTTP: ${request.status} ${request.statusText}`)
      }
      
      const data = await request.json()
      console.log('Respuesta del servidor:', data)
      
      if (data.status === 'success') {
        const productoDevuelto = data.productoGuardado || data.producto
        
        if (productoDevuelto && productoDevuelto.imagen) {
          const fotoFormateada = {
            _id: productoDevuelto._id,
            titulo: productoDevuelto.nombre,
            descripcion: productoDevuelto.descripcion,
            imagen: productoDevuelto.imagen
          }
          
          setFotos(actual => [...actual, fotoFormateada])
          setTimeout(() => obtenerFotos(), 500)
          console.log('✅ Foto agregada exitosamente')
        } else {
          console.warn('Producto sin imagen:', productoDevuelto)
          throw new Error('El servidor no devolvió una imagen válida')
        }
      } else {
        throw new Error(data.message || 'Error desconocido del servidor')
      }
    } catch (error) {
      console.error('❌ Error al agregar foto:', error.message)
      console.error('Causa probable: ¿Backend no está corriendo en localhost:3000?')
      throw error
    }
  }

  const actualizarFoto = async (id, formularioData) => {
    try {
      const urlApi = ConstantesGlobales.url + 'producto/editarProducto/' + id
      console.log('URL del API:', urlApi)
      
      // Adaptar los campos al formato que espera el backend
      const datosProcesados = {
        nombre: formularioData.titulo,
        descripcion: formularioData.descripcion,
        imagenUrl: formularioData.imagen,
        precio: 0
      }
      
      console.log('Intentando actualizar foto:', {
        nombre: datosProcesados.nombre,
        descripcion: datosProcesados.descripcion,
        imagenUrlLength: datosProcesados.imagenUrl.length
      })
      
      const request = await fetch(urlApi, {
        method: 'PUT',
        body: JSON.stringify(datosProcesados),
        headers: {
          'Content-Type': 'application/json'
        }
      })
      
      console.log('Estado de respuesta:', request.status, request.statusText)
      
      if (!request.ok) {
        const errorText = await request.text()
        console.error('Error HTTP completo:', errorText)
        throw new Error(`Error HTTP: ${request.status} ${request.statusText}`)
      }
      
      const data = await request.json()
      console.log('Respuesta del servidor:', data)
      
      if (data.status === 'success') {
        const productoDevuelto = data.productoEditado || data.producto
        
        if (productoDevuelto) {
          const fotoFormateada = {
            _id: productoDevuelto._id,
            titulo: productoDevuelto.nombre,
            descripcion: productoDevuelto.descripcion,
            imagen: productoDevuelto.imagen
          }
          
          // Actualizar en el estado local
          setFotos(actual => actual.map(foto => 
            String(foto._id) === String(id) ? fotoFormateada : foto
          ))
          setTimeout(() => obtenerFotos(), 500)
          console.log('✅ Foto actualizada exitosamente')
        } else {
          console.warn('Producto actualizado sin datos:', productoDevuelto)
          throw new Error('El servidor no devolvió los datos correctamente')
        }
      } else {
        throw new Error(data.message || 'Error desconocido del servidor')
      }
    } catch (error) {
      console.error('❌ Error al actualizar foto:', error.message)
      throw error
    }
  }

  return (
    <Routes>
      <Route path='/' element={<Galeria fotos={fotos} eliminarFoto={eliminarFoto} refrescarFotos={obtenerFotos} />} />
      <Route path='/subir' element={<SubirFotos agregarFoto={agregarFoto} />} />
      <Route path='/editar/:id' element={<EditarFoto fotos={fotos} actualizarFoto={actualizarFoto} />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}


