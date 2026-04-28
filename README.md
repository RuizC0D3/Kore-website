# KORE - E-commerce Minimalista

Una tienda de tecnología de alto rendimiento construida con React, Vite, y Supabase.

## Características

- **Ultra-minimalista** - Estilo Apple, paleta monocromática con acentos sutiles
- **Alto rendimiento** - Construido con Vite para carga rápida
- **Estado fluido** - Zustand para gestión de carrito
- **Responsive** - Diseño móvil-first
- **Filtros en tiempo real** - Categoría y rango de precio
- **Integración con Supabase** - Backend-as-a-service para productos y stock

## Tech Stack

- **Frontend**: React 19 + Vite
- **Estilos**: Tailwind CSS v3
- **Estado**: Zustand
- **Routing**: React Router DOM v6
- **Animations**: Framer Motion
- **Backend**: Supabase

## Configuración

### 1. Clona el repositorio

```bash
git clone <repository-url>
cd Kore-website
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Configura Supabase

1. Crea un nuevo proyecto en [Supabase](https://supabase.com)
2. Copia tus credenciales de la API (Project URL y anon key)
3. Edita el archivo `.env` y agrega tus credenciales:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
VITE_SUPABASE_SECRET=tu-secret-key
```

### 4. Configura la base de datos

Ejecuta el script SQL en `supabase-schema.sql` en el editor SQL de Supabase para crear las tablas de categorías y productos.

### 5. Inicia el desarrollo

```bash
npm run dev
```

## Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia servidor de desarrollo |
| `npm run build` | Build para producción |
| `npm run preview` | Previsualiza la build de producción |

## Estructura del Proyecto

```
src/
├── components/     # Componentes UI (Navbar, Footer, ProductCard, CartDrawer)
├── pages/          # Páginas de la aplicación
├── store/          # Zustand stores
├── types/          # Tipos TypeScript
├── services/       # Servicios API
└── utils/          # Utilidades
```

## Categorías

- Procesadores
- Tarjetas Gráficas
- Consolas
- Celulares

## Estilo

El diseño sigue un enfoque minimalista con:
- Espacio en blanco generoso
- Tipografía limpia (Inter)
- Colores: blanco (#FAFAFA) con textos negros (#1A1A1A)
- Acentos verdes emerald (#10B981)
