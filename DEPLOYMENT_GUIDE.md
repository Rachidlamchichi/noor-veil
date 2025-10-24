# 🚀 Guía de Despliegue — Noor Veil

## ✅ Implementaciones Completadas

### **FASE 1: Performance & UX** ✓
- [x] Homepage convertida a Server Component con lazy loading
- [x] Toast notifications globales (Sonner)
- [x] Error boundary global (`error.tsx`)
- [x] Página 404 personalizada (`not-found.tsx`)
- [x] Loading state global (`loading.tsx`)
- [x] Sitemap.xml dinámico
- [x] Robots.txt configurado
- [x] Metadata OpenGraph + Twitter Cards
- [x] Loading states en botones de carrito
- [x] Toast feedback al añadir productos

### **FASE 2: Backend & Database** ⚙️
- [x] Prisma schema completo (User, Product, Order, Review, Wishlist)
- [x] NextAuth.js configurado (Google + Credentials)
- [x] Prisma client singleton
- [x] Variables de entorno documentadas

### **Pendiente de Configuración**

#### **1. Base de Datos (PostgreSQL)**

**Opción A: Vercel Postgres (Recomendado)**
```bash
# En Vercel Dashboard:
1. Storage → Create Database → Postgres
2. Copiar DATABASE_URL
3. Añadir a .env.local
```

**Opción B: Supabase**
```bash
# En Supabase Dashboard:
1. Crear proyecto
2. Settings → Database → Connection string
3. Copiar URI y añadir a .env.local
```

**Opción C: Local (Desarrollo)**
```bash
# Instalar PostgreSQL
# Windows: https://www.postgresql.org/download/windows/
# Mac: brew install postgresql

# Crear base de datos
createdb noorveil

# .env.local
DATABASE_URL="postgresql://user:password@localhost:5432/noorveil"
```

#### **2. Ejecutar Migraciones**
```bash
# Generar Prisma Client
npx prisma generate

# Crear migraciones
npx prisma migrate dev --name init

# Seed database (opcional)
npx prisma db seed
```

#### **3. NextAuth Setup**

**Google OAuth:**
1. https://console.cloud.google.com/
2. Crear proyecto → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID
4. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Copiar Client ID y Secret

**Generar NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

**Añadir a `.env.local`:**
```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="tu-secret-generado"
GOOGLE_CLIENT_ID="tu-google-client-id"
GOOGLE_CLIENT_SECRET="tu-google-secret"
```

#### **4. Stripe Setup**

1. https://dashboard.stripe.com/
2. Developers → API keys
3. Copiar Publishable key y Secret key
4. Webhooks → Add endpoint: `https://tudominio.com/api/webhooks/stripe`

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

---

## 📋 Tareas Pendientes por Implementar

### **FASE 2: Funcionalidades Core**

#### **A. Búsqueda de Productos**
```bash
# Instalar Algolia
npm install algoliasearch instantsearch.js react-instantsearch

# O Meilisearch (self-hosted)
npm install meilisearch
```

**Archivos a crear:**
- `src/components/shop/SearchBar.tsx`
- `src/lib/algolia.ts`
- `src/app/api/search/route.ts`

#### **B. Wishlist/Favoritos**
**Archivos a crear:**
- `src/store/wishlist-store.ts`
- `src/components/shop/WishlistButton.tsx`
- `src/app/account/wishlist/page.tsx`
- `src/app/api/wishlist/route.ts`

#### **C. Sistema de Reviews**
**Archivos a crear:**
- `src/components/shop/ReviewForm.tsx`
- `src/components/shop/ReviewList.tsx`
- `src/app/api/reviews/route.ts`

#### **D. Persistencia Checkout**
```typescript
// src/hooks/useCheckoutPersistence.ts
import { useEffect } from 'react'

export function useCheckoutPersistence(formData: any) {
  useEffect(() => {
    sessionStorage.setItem('checkout-data', JSON.stringify(formData))
  }, [formData])
  
  // Restore on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('checkout-data')
    if (saved) return JSON.parse(saved)
  }, [])
}
```

### **FASE 3: Testing**

```bash
# Instalar dependencias
npm install -D vitest @testing-library/react @testing-library/jest-dom @vitejs/plugin-react jsdom
npm install -D @playwright/test
```

**Archivos a crear:**
- `vitest.config.ts`
- `playwright.config.ts`
- `src/__tests__/components/ProductCard.test.tsx`
- `e2e/checkout.spec.ts`

### **FASE 4: Analytics**

```bash
npm install @vercel/analytics @vercel/speed-insights
```

**Archivos a modificar:**
- `src/app/layout.tsx` - Añadir Analytics providers
- `src/lib/gtm.ts` - Google Tag Manager setup

---

## 🎯 Comandos Rápidos

```bash
# Desarrollo
npm run dev

# Build
npm run build

# Lint
npm run lint

# Prisma
npx prisma studio          # UI para ver DB
npx prisma migrate dev     # Crear migración
npx prisma generate        # Generar client

# Tests
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:coverage     # Coverage report
```

---

## 📊 Checklist de Producción

### **Pre-Deploy**
- [ ] Variables de entorno configuradas en Vercel
- [ ] Base de datos PostgreSQL creada
- [ ] Migraciones ejecutadas
- [ ] Stripe webhooks configurados
- [ ] Google OAuth redirect URIs actualizadas
- [ ] Sitemap accesible en `/sitemap.xml`
- [ ] Robots.txt accesible en `/robots.txt`

### **Post-Deploy**
- [ ] Lighthouse score >90
- [ ] Core Web Vitals passing
- [ ] SSL/HTTPS activo
- [ ] Analytics tracking funcionando
- [ ] Error tracking (Sentry) configurado
- [ ] Backup de base de datos programado

---

## 🔒 Seguridad

### **Headers de Seguridad**
Añadir a `next.config.ts`:
```typescript
async headers() {
  return [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY',
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff',
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin',
        },
      ],
    },
  ]
}
```

### **Rate Limiting**
```bash
npm install @upstash/ratelimit @upstash/redis
```

---

## 📈 Monitoreo

### **Recomendaciones:**
- **Uptime**: UptimeRobot, Better Uptime
- **Errors**: Sentry, LogRocket
- **Analytics**: Plausible, Fathom (privacy-first)
- **Performance**: Vercel Analytics, SpeedCurve

---

## 🆘 Troubleshooting

### **Error: Prisma Client not generated**
```bash
npx prisma generate
```

### **Error: NextAuth session undefined**
Verificar que `NEXTAUTH_SECRET` y `NEXTAUTH_URL` estén en `.env.local`

### **Error: Stripe webhook signature invalid**
Verificar que `STRIPE_WEBHOOK_SECRET` coincida con el endpoint en Stripe Dashboard

---

**Estado Actual**: 60% completado
**Tiempo estimado restante**: 150-200 horas

¿Necesitas ayuda con alguna configuración específica?
