# 🛒 Sistema de Gestión de Productos
### Ejemplo práctico con React + Node.js + TypeScript

Un sistema completo de inventario/catálogo de productos con operaciones CRUD, diseño moderno y arquitectura profesional.

## 📋 Características

### Backend (Node.js + TypeScript + Express)
- ✅ **API RESTful** completa con Express
- ✅ **TypeScript** para type-safety
- ✅ **CRUD completo** de productos
- ✅ **Validación** de datos
- ✅ **Manejo de errores** robusto
- ✅ **Base de datos en memoria** (fácil de cambiar a MongoDB/PostgreSQL)
- ✅ **CORS** configurado

### Frontend (React + TypeScript + Vite)
- ✅ **React 18** con TypeScript
- ✅ **Diseño moderno** con tema oscuro
- ✅ **Animaciones suaves** y micro-interacciones
- ✅ **Responsive design** para móviles y desktop
- ✅ **Búsqueda y filtros** en tiempo real
- ✅ **Estadísticas** del inventario
- ✅ **Formularios con validación**
- ✅ **Estados de carga y error**

## 🚀 Instalación y Uso

### 1. Instalar dependencias del Backend

```bash
cd backend
npm install
```

### 2. Instalar dependencias del Frontend

```bash
cd frontend
npm install
```

### 3. Iniciar el Backend

En una terminal:

```bash
cd backend
npm run dev
```

El servidor estará disponible en: **http://localhost:5000**

### 4. Iniciar el Frontend

En otra terminal:

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 📁 Estructura del Proyecto

```
exampleReactNode/
│
├── backend/                      # API Node.js + TypeScript
│   ├── src/
│   │   ├── controllers/         # Lógica de negocio
│   │   │   └── productController.ts
│   │   ├── routes/              # Definición de rutas
│   │   │   └── productRoutes.ts
│   │   ├── types/               # Interfaces TypeScript
│   │   │   └── Product.ts
│   │   ├── data/                # Datos simulados
│   │   │   └── products.ts
│   │   └── index.ts             # Punto de entrada
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
│
└── frontend/                     # Aplicación React
    ├── src/
    │   ├── components/          # Componentes reutilizables
    │   │   ├── ProductCard.tsx
    │   │   ├── ProductCard.css
    │   │   ├── ProductForm.tsx
    │   │   └── ProductForm.css
    │   ├── services/            # Servicios API
    │   │   └── api.ts
    │   ├── types/               # Interfaces TypeScript
    │   │   └── Product.ts
    │   ├── App.tsx              # Componente principal
    │   ├── App.css
    │   ├── main.tsx             # Punto de entrada
    │   └── index.css            # Estilos globales
    ├── index.html
    ├── package.json
    └── vite.config.ts
```

## 🔌 Endpoints de la API

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto por ID |
| POST | `/api/products` | Crear un nuevo producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |
| GET | `/api/products/category/:category` | Obtener productos por categoría |

### Ejemplo de Producto (JSON)

```json
{
  "id": "1",
  "name": "Laptop Dell XPS 13",
  "description": "Laptop ultraportátil con procesador Intel i7",
  "price": 1299.99,
  "stock": 15,
  "category": "Electrónica",
  "imageUrl": "https://example.com/image.jpg",
  "createdAt": "2024-01-15T00:00:00.000Z"
}
```

## 🎨 Características de Diseño

- **Tema oscuro moderno** con paleta de colores curada
- **Gradientes sutiles** y efectos glassmorphism
- **Animaciones fluidas** para mejor UX
- **Tipografía Inter** para legibilidad premium
- **Badges de estado** para stock de productos
- **Hover effects** interactivos
- **Modal forms** con transiciones suaves
- **Grid responsivo** adaptable

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- TypeScript
- ts-node-dev (desarrollo)
- CORS
- dotenv

### Frontend
- React 18
- TypeScript
- Vite
- CSS Modules
- Google Fonts (Inter)

## 📝 Casos de Uso Reales

Este ejemplo simula sistemas reales de:
- 🏪 E-commerce/Catálogos de productos
- 📦 Sistemas de inventario
- 🏢 Gestión de almacenes
- 📊 Dashboards administrativos

## 🔄 Próximos Pasos (Extensiones Posibles)

1. **Base de datos real**: MongoDB, PostgreSQL
2. **Autenticación**: JWT, OAuth
3. **Imágenes**: Upload de archivos (Multer, Cloudinary)
4. **Paginación**: Para grandes listados
5. **Exportación**: PDF, Excel
6. **Gráficos**: Chart.js, Recharts
7. **Tests**: Jest, React Testing Library
8. **Deploy**: Heroku, Vercel, Railway

## 📚 Conceptos Aprendidos

- ✅ Arquitectura **cliente-servidor**
- ✅ API RESTful
- ✅ TypeScript en backend y frontend
- ✅ Estado en React (useState, useEffect)
- ✅ Fetch API y manejo de promesas
- ✅ Componentes reutilizables
- ✅ Props y eventos en React
- ✅ CSS moderno con variables CSS
- ✅ Responsive design
- ✅ Manejo de errores
- ✅ Validación de formularios

## 👨‍💻 Autor

Creado como ejemplo educativo para CEI - Desarrollo Web

---

**¡Disfruta programando! 🚀**
