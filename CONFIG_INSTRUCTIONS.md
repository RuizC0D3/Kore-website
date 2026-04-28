# Instrucciones de Configuración - Kore Ecommerce

## Configuración de Supabase

Tu archivo `.env` ya está configurado con las credenciales proporcionadas:

```
VITE_SUPABASE_URL=https://cotxrxczajlwawalkkaa.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvdHhtcnhjemFqbHdhYWxra2FvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczMTQ5NTksImV4cCI6MjA5Mjg5MDk1OX0.cXud1q5ZkZswJ7FQDXtcmFJVsmtwyJR6-u1nsm1VhFQ
VITE_SUPABASE_SECRET=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvdHhtcnhjemFqbHdhYWxra2FvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NzMxNDk1OSwiZXhwIjoyMDkyODkwOTU5fQ.axuyAdQf68J__Knij3M6gfvm9jyNQQdUbv9Jm63z6hw
```

**Si necesitas cambiar las credenciales**, edita el archivo `.env` y actualiza los valores.

## Rutas Disponibles

La aplicación ahora tiene las siguientes rutas configuradas:

- `/` - Página de Inicio (Home)
- `/category/:id` - Página de categorías (procesadores, tarjetas-graficas, consolas, celulares)
- `/product/:id` - Página de detalle de producto
- `/cart` - Carrito de compras
- `/checkout` - Proceso de pago
- `/about` - Sobre Nosotros
- `/contact` - Contacto

## Rutas del Footer y Navbar

Las rutas del Footer coinciden con:
- `/category/procesadores`
- `/category/tarjetas-graficas`
- `/category/consolas`
- `/category/celulares`
- `/about`
- `/contact`

## Comandos Disponibles

- `npm run dev` - Iniciar servidor de desarrollo (http://localhost:3000)
- `npm run build` - Build para producción
- `npm run preview` - Preview de la construcción
- `npm run lint` - Run ESLint

## Archivos JavaScript/JSX

Todos los archivos han sido convertidos de TypeScript a JavaScript:
- `src/App.jsx` - Componente principal con rutas
- `src/main.jsx` - Punto de entrada
- `src/store/` - Zustand stores (cart, products, categories)
- `src/pages/` - Páginas de la aplicación
- `src/components/` - Componentes reutilizables
- `src/services/api.js` - Servicio API con Supabase
- `src/utils/supabase.js` - Cliente de Supabase

## Solución de Errores

### Error "Failed to fetch"
Asegúrate de que tu servidor de Supabase esté operativo y que las credenciales en `.env` sean correctas.

### Error "No routes matched location"
Asegúrate de que las rutas en el Footer coincidan con las rutas definidas en `App.jsx`. Las categorías disponibles son:
- `procesadores`
- `tarjetas-graficas`
- `consolas`
- `celulares`

## Contacto

Si tienes problemas, revisa:
1. Que el servidor de Supabase esté operativo
2. Que las credenciales en `.env` sean correctas
3. La consola del navegador para errores detallados
