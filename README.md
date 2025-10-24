# 🌙 Noor Veil — E-commerce Premium de Moda Modesta

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth-green)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)](https://tailwindcss.com/)

**Noor Veil** es una plataforma e-commerce completa de moda modesta premium para mujeres musulmanas modernas. Construida con Next.js 16, Supabase, TypeScript y Tailwind CSS.

🌐 **[Ver Demo en Vivo](https://noor-veil.vercel.app)** | 📖 **[Documentación](./docs)**

---

## 🚀 Stack Tecnológico

### Core
- **Framework**: Next.js 16.0 (App Router, Server Components, TypeScript)
- **Authentication**: Supabase Auth (Email/Password + Google OAuth)
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS 4.0
- **State Management**: Zustand (carrito persistente)
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Notifications**: Sonner (toast notifications)

### Features
- ✅ Sistema de autenticación completo
- ✅ Login como puerta de entrada (tipo Instagram)
- ✅ 5 páginas principales profesionales
- ✅ Carrito de compras persistente
- ✅ Checkout multistep validado
- ✅ Middleware de protección de rutas
- ✅ Responsive design (mobile-first)
- ✅ Optimización de imágenes (Next/Image)
- ✅ SEO optimizado

---

## 📂 Estructura del Proyecto

```
noor-veil/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx              # Login (puerta de entrada)
│   │   ├── signup/               # Registro de usuarios
│   │   ├── home/                 # Homepage (después del login)
│   │   ├── collections/          # Página de colecciones
│   │   ├── lookbook/             # Inspiración de estilo
│   │   ├── story/                # Historia de la marca
│   │   ├── community/            # Comunidad y eventos
│   │   ├── shop/                 # Tienda y productos
│   │   ├── cart/                 # Carrito de compras
│   │   ├── checkout/             # Proceso de pago
│   │   ├── account/              # Cuenta de usuario
│   │   └── auth/                 # Callbacks de autenticación
│   ├── components/
│   │   ├── layout/               # Header, Footer, Navigation
│   │   ├── shop/                 # Componentes de tienda
│   │   ├── home/                 # Componentes de homepage
│   │   ├── shared/               # Componentes compartidos
│   │   └── ui/                   # Componentes UI base
│   ├── utils/
│   │   └── supabase/             # Clientes de Supabase
│   │       ├── client.ts         # Cliente para componentes
│   │       ├── server.ts         # Cliente para servidor
│   │       └── middleware.ts     # Middleware de auth
│   ├── hooks/
│   │   └── useAuth.ts            # Hook de autenticación
│   ├── contexts/
│   │   └── AuthContext.tsx       # Context de auth
│   ├── config/
│   │   └── routes.ts             # Configuración de rutas
│   ├── store/
│   │   └── cart-store.ts         # Zustand store
│   ├── lib/
│   │   ├── products.ts           # Datos de productos
│   │   └── utils.ts              # Utilidades
│   └── types/
│       └── product.ts            # Tipos TypeScript
├── middleware.ts                 # Middleware raíz
├── next.config.ts                # Configuración de Next.js
├── tailwind.config.ts            # Configuración de Tailwind
├── tsconfig.json                 # Configuración de TypeScript
├── package.json                  # Dependencias
└── env.example                   # Variables de entorno ejemplo
```

---

## 🛠️ Instalación y Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Abrir en navegador
http://localhost:3000

# Build de producción
npm run build

# Lint
npm run lint
```

---

## ✨ Funcionalidades Implementadas

### 🔐 Autenticación
- **Login como puerta de entrada**: Similar a Instagram/Facebook
- **Registro de usuarios**: Email/password + Google OAuth
- **Protección de rutas**: Middleware que protege todo el sitio
- **Sesión persistente**: Gestión de sesiones con Supabase
- **Perfil dinámico**: Datos reales del usuario autenticado

### 🏠 Páginas Principales

1. **Homepage** (`/home`)
   - Hero con imagen de fondo y gradiente
   - Categorías principales (Hijabs, Kaftans, Accesorios)
   - Banner de colección destacada
   - Sección de valores
   - CTA de comunidad

2. **Collections** (`/collections`)
   - 4 colecciones completas
   - Hero grande con colección destacada
   - Grid de colecciones con hover effects
   - Información detallada (temporada, piezas, colores)

3. **Lookbook** (`/lookbook`)
   - 6 looks inspiradores
   - Botones de interacción (Me gusta, Compartir, Guardar)
   - Información de ocasión perfecta
   - Consejos de estilismo

4. **Story** (`/story`)
   - Timeline 2020-2025
   - Valores fundamentales
   - Equipo fundador
   - Sección de artesanía

5. **Community** (`/community`)
   - Estadísticas de comunidad
   - Próximos eventos
   - Beneficios de la comunidad
   - Testimonios de miembros

### 🛍️ E-commerce
- **Shop**: Listado con filtros y ordenación
- **Producto**: Galería, selección color/talla, añadir al carrito
- **Carrito**: Persistente (Zustand + localStorage)
- **Checkout**: Formulario multistep validado
- **Account**: Perfil de usuario con historial

### 🎨 UI/UX
- **Design System**: Paleta Noor (gold, taupe, cream)
- **Responsive**: Mobile-first design
- **Animaciones**: Hover effects y transiciones
- **SEO**: Metadata optimizado
- **Performance**: Next/Image optimization

---

## 🔧 Próximos Pasos Recomendados

### Backend & Auth
- [ ] Implementar `next-auth` para login/registro
- [ ] Crear endpoints API: `GET /api/account`, `GET /api/orders`, `POST /api/checkout`, `POST /api/newsletter`
- [ ] Integrar Stripe Checkout real (actualmente mock)

### UX Enhancements
- [ ] Añadir toasts/alerts para feedback (añadir al carrito, errores)
- [ ] Máscaras de input (tarjeta, teléfono)
- [ ] Guardar formulario checkout en `sessionStorage`
- [ ] Implementar búsqueda de productos

### Internacionalización
- [ ] Integrar `next-intl` para ES/EN/AR
- [ ] Traducir contenido y metadata

### Testing & QA
- [ ] Configurar Playwright para E2E tests
- [ ] Unit tests con React Testing Library
- [ ] Storybook para componentes UI

---

## 📦 Dependencias Principales

```json
{
  "dependencies": {
    "next": "16.0.0",
    "react": "19.2.0",
    "zustand": "^5.0.8",
    "react-hook-form": "^7.65.0",
    "zod": "^4.1.12",
    "@hookform/resolvers": "^3.x",
    "framer-motion": "^12.23.24",
    "lucide-react": "^0.546.0",
    "class-variance-authority": "^0.7.1",
    "tailwind-merge": "^3.3.1",
    "@stripe/stripe-js": "^8.1.0"
  }
}
```

---

## 🌐 Deployment en Vercel

### Paso 1: Preparar Supabase

1. **Crear proyecto en Supabase**
   - Ve a [supabase.com](https://supabase.com)
   - Crea un nuevo proyecto
   - Guarda las credenciales

2. **Configurar Google OAuth**
   - En Supabase Dashboard → Authentication → Providers
   - Habilita Google
   - Añade las URLs de callback:
     ```
     https://tu-proyecto.supabase.co/auth/v1/callback
     https://tu-dominio.vercel.app/auth/callback
     ```

### Paso 2: Deploy en Vercel

1. **Conectar repositorio**
   ```bash
   # Instalar Vercel CLI
   npm i -g vercel
   
   # Login
   vercel login
   
   # Deploy
   vercel
   ```

2. **Configurar variables de entorno en Vercel**
   - Ve a tu proyecto en Vercel Dashboard
   - Settings → Environment Variables
   - Añade las siguientes variables:
   
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
   SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
   ```

3. **Redeploy**
   ```bash
   vercel --prod
   ```

### Paso 3: Configurar dominio (Opcional)

1. En Vercel Dashboard → Settings → Domains
2. Añade tu dominio personalizado
3. Actualiza las URLs de callback en Supabase

### Otras plataformas

- **Netlify**: Compatible con Next.js
- **Railway**: Soporta Next.js standalone
- **Render**: Compatible con Docker

**Nota**: Asegúrate de configurar las variables de entorno en cada plataforma.

---

## 📝 Notas de Desarrollo

### Server vs Client Components
- Hooks de Zustand y Supabase solo en componentes cliente (`"use client"`)
- Middleware se ejecuta en edge runtime
- Server Components para mejor performance

### Imágenes
- Configuradas remote patterns para Unsplash en `next.config.ts`
- Usar Next/Image para optimización automática
- Imágenes con parámetro `?w=` para tamaño específico

### Autenticación
- Middleware protege todas las rutas excepto `/`, `/signup`, `/auth/callback`
- Usuarios autenticados son redirigidos a `/home`
- Usuarios no autenticados son redirigidos a `/` (login)

### Build
- `npm run build` genera rutas estáticas/SSG
- Ejecutar `npm run lint` antes de commits
- Verificar que no haya errores de TypeScript

---

## 📧 Contacto

Para consultas sobre el proyecto Noor Veil:
- Email: hola@noorveil.com
- Instagram: @noorveil

---

**Desarrollado con ❤️ para la comunidad musulmana moderna**
