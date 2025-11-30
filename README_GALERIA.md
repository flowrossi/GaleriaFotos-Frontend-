# 📸 Galería de Fotos - Frontend

Una galería de fotos moderna y responsiva construida con React, Material-UI y Vite.

## ✨ Características

- **Galería Grid Responsiva**: Visualiza tus fotos en un grid que se adapta a cualquier tamaño de pantalla
- **Modal de Visualización**: Abre fotos en tamaño completo con controles de descarga y eliminación
- **Subir Fotos**: Interfaz sencilla para subir nuevas fotos con título y descripción
- **Descargar Fotos**: Descarga cualquier foto directamente desde la galería
- **Eliminar Fotos**: Elimina fotos con confirmación de seguridad
- **Diseño Moderno**: Interfaz intuitiva con gradientes y animaciones suaves

## 🚀 Requisitos

- Node.js 16+ 
- npm o yarn

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build
```

## 📁 Estructura del Proyecto

```
Galeria-Frontend/
├── src/
│   ├── pages/
│   │   ├── Galeria.jsx        # Página principal de la galería
│   │   └── SubirFotos.jsx     # Página para subir nuevas fotos
│   ├── styles/
│   │   ├── Galeria.css        # Estilos de la galería
│   │   └── SubirFotos.css     # Estilos de subida de fotos
│   ├── App.jsx                 # Componente principal
│   ├── App.css                 # Estilos principales
│   ├── Routing.jsx             # Configuración de rutas
│   ├── index.css               # Estilos globales
│   └── main.jsx                # Punto de entrada
└── package.json
```

## 🛣️ Rutas Disponibles

- `/` - Página principal de la galería
- `/subir` - Página para subir nuevas fotos

## 🔗 Conexión con Backend

La aplicación se conecta a un backend API usando las siguientes endpoints:

- **GET** `/producto/traerProductos` - Obtiene todas las fotos
- **POST** `/producto/crearProducto` - Crea una nueva foto
- **DELETE** `/producto/eliminarProducto/:id` - Elimina una foto

Asegúrate de configurar la URL base del API en `src/helpers/ConstantesGlobales.jsx`

## 🎨 Tema

El proyecto utiliza un esquema de colores basado en gradientes:
- **Gradiente Principal**: `#667eea` → `#764ba2`
- **Fondo**: `#f5f5f5` (gris claro)
- **Texto**: `#212121` (gris oscuro)

## 📱 Responsive

La galería se adapta perfectamente a:
- 📱 Dispositivos móviles (320px+)
- 📊 Tablets (600px+)
- 💻 Pantallas medianas (900px+)
- 🖥️ Pantallas grandes (1200px+)

## 🛠️ Tecnologías Utilizadas

- **React** 19.1.1
- **Material-UI** 7.3.1
- **React Router** 7.9.1
- **Vite** - Build tool
- **CSS3** - Estilos y animaciones

## 📝 Notas

- Las fotos se almacenan en base64 en la base de datos
- Se incluye validación de campos antes de subir
- Las fotos tienen confirmación de eliminación
- La interfaz es totalmente responsiva

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor abre un issue o pull request para cambios importantes.
