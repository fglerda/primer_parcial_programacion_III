# Food Store - Primer Parcial Programación III

**Alumno:** Fernando Lerda  
**Materia:** Programación III - Tecnicatura Universitaria en Programación (UTN)

---
## Link al video explicativo

https://www.youtube.com/watch?v=h2prFJnug2w

---

## 📋 Descripción

Evolución del proyecto **Food Store** hacia una aplicación frontend dinámica e interactiva. 
Se implementó un catálogo de productos con búsqueda y filtrado por categoría, un carrito 
de compras con persistencia en localStorage, y un panel de administración para gestionar 
los productos.

---

## 🚀 Instalación y uso

### 1. Clonar el repositorio
```bash
git clone https://github.com/fglerda/primer_parcial_programacion_III.git
cd proteger_rutas
```

### 2. Instalar dependencias
```bash
pnpm install
```

### 3. Ejecutar el proyecto
```bash
pnpm dev
```

La aplicación estará disponible en `http://localhost:5173`

---

## 👤 Usuarios de prueba

El sistema de login es básico y educativo — no valida credenciales reales.
Para acceder seleccioná el rol deseado en el formulario de login:

| Rol | Acceso |
|-----|--------|
| `client` | Catálogo de productos y carrito |
| `admin` | Panel de administración |

---

## ✅ Funcionalidades implementadas

### Catálogo de productos
- Renderizado dinámico desde localStorage
- Búsqueda por nombre (parcial y sin distinción de mayúsculas)
- Filtrado por categoría desde el menú lateral
- Botón para volver a ver todos los productos

### Carrito de compras
- Agregar productos desde el catálogo
- Si el producto ya existe, incrementa la cantidad en vez de duplicarlo
- Visualización de nombre, precio, cantidad y subtotal por producto
- Cálculo del total general
- Botones para sumar y restar cantidad
- Eliminar producto individual
- Vaciar carrito completo
- Persistencia en localStorage

### Panel de administración
- Tabla con todos los productos disponibles
- Eliminar productos de la lista
- Formulario para agregar nuevos productos con nombre, descripción, precio, categoría e imagen
- Los productos agregados quedan disponibles inmediatamente en el catálogo del cliente

---

## 📁 Estructura del proyecto

```

src/
├── data/
│   └── data.ts                 ← productos, getProducts() y getCategories()
│
├── pages/
│   ├── admin/home/          
│   │         ├── home.html     ← panel de administración
│   │         └── home.ts       ← lógica: tabla de productos, agregar y borrar
│   │
│   ├── auth/
│   │   ├── login/
│   │   │   ├── login.html      ← formulario de login
│   │   │   └── login.ts        ← lógica: autenticación y redirección por rol
│   │   └── registro/           ← (no utilizado en este parcial)
│   │       ├── registro.html
│   │       └── registro.ts 
│   │
│   ├── client/home/            ← (no utilizado en este parcial)
│   │          ├── home.html   
│   │          └── home.ts
│   │
│   └──store/
│       ├── cart/
│       │   ├── cart.html       ← vista del carrito
│       │   └── cart.ts         ← lógica: carrito, cantidades, total
│       └── home/
│           ├── home.html       ← catálogo de productos
│           └── home.ts         ← lógica: render, búsqueda, filtros
│    
├── types/
│   ├── categoria.ts            ← interface Icategoria
│   ├── IUser.ts                ← interface IUser (del repo base)
│   ├── product.ts              ← interfaces Product y CartItem
│   └── Rol.ts                  ← tipo Rol: "admin" | "client" (del repo base)
│         
├── utils/                      
│       ├── auth.ts             ← verificación de rol y sesión (guard)
│       ├── localStorage.ts     ← funciones para leer/escribir en localStorage
│       └── navigate.ts         ← función de redirección
│
├── main.ts                     ← (no utilizado en este parcial)
├── style.css                   ← estilos globales
├── vite-env.ts                 ← tipos de entorno Vite
├── package.json                ← dependencias y scripts
└── README.md                   ← este archivo

```
