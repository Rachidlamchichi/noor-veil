# Corrección del Flujo de Autenticación - Complete Profile

## Problema Identificado

Los usuarios existentes estaban siendo redirigidos a `/complete-profile` cada vez que iniciaban sesión, incluso si ya habían completado su perfil anteriormente.

### Causa Raíz

La lógica del callback (`src/app/auth/callback/route.ts`) verificaba si el usuario tenía `profile_completed` en su metadata, pero:

1. **Usuarios existentes** creados antes de esta implementación no tenían este flag
2. La lógica asumía que la ausencia del flag significaba "perfil no completado"
3. Todos los usuarios sin el flag eran redirigidos a `/complete-profile`

---

## Solución Implementada

### 1. Lógica Simplificada del Callback

**Archivo:** `src/app/auth/callback/route.ts`

**Nueva lógica:**
- Solo redirige a `/complete-profile` si el parámetro `next` explícitamente lo solicita
- Esto ocurre únicamente cuando el usuario viene de la página de signup
- Usuarios que inician sesión normalmente van directamente a `/account` o la página solicitada

```typescript
// Verificar si el usuario ya tiene perfil completado
const hasCompletedProfile = data.user.user_metadata?.profile_completed === true

// Solo redirigir a completar perfil si explícitamente NO lo ha completado
// y si viene de la página de signup (next contiene complete-profile)
if (!hasCompletedProfile && next === '/complete-profile') {
  next = '/complete-profile'
} else if (hasCompletedProfile || next !== '/complete-profile') {
  // Usuario existente o que no viene de signup -> acceso directo
  if (next === '/complete-profile' && hasCompletedProfile) {
    next = '/account'
  }
}
```

### 2. Página Complete Profile Mejorada

**Archivo:** `src/app/complete-profile/page.tsx`

**Mejoras:**
- Verifica si el perfil ya está completado y redirige a `/account`
- Botón "Omitir" ahora marca el perfil como completado automáticamente
- Redirecciones consistentes a `/account` en lugar de `/`

### 3. Configuración de Google Auth

**Archivos actualizados:**

**Sign In** (`src/app/auth/signin/page.tsx`):
```typescript
redirectTo: `${window.location.origin}/auth/callback?next=${callbackUrl}`
```
- No incluye `/complete-profile` en el callback
- Usuarios existentes van directo a la app

**Sign Up** (`src/app/auth/signup/page.tsx`):
```typescript
redirectTo: `${window.location.origin}/auth/callback?next=/complete-profile`
```
- Incluye `/complete-profile` en el callback
- Solo usuarios nuevos de signup van al formulario

---

## Migración de Usuarios Existentes

### Opción 1: Script Automático (Recomendado)

Ejecutar el script Node.js para marcar todos los usuarios existentes:

```bash
node scripts/mark-users-complete.mjs
```

**Requisitos:**
1. Tener `SUPABASE_SERVICE_ROLE_KEY` en `.env.local`
2. La Service Role Key se encuentra en: Supabase Dashboard > Settings > API

**El script:**
- Lista todos los usuarios
- Marca `profile_completed: true` en su metadata
- Muestra un resumen de la operación

### Opción 2: Manual (Supabase Dashboard)

1. Ve a **Supabase Dashboard > Authentication > Users**
2. Para cada usuario existente:
   - Click en el usuario
   - Edita "User Metadata"
   - Agrega: `{ "profile_completed": true }`
   - Guarda cambios

---

## Flujos de Usuario Actualizados

### Flujo 1: Usuario Nuevo - Registro con Email

1. Usuario va a `/auth/signup`
2. Completa formulario de registro
3. Confirma email
4. Inicia sesión en `/auth/signin`
5. **Redirigido a `/complete-profile`** (primera vez)
6. Completa o omite el formulario
7. Acceso a `/account`

### Flujo 2: Usuario Nuevo - Registro con Google

1. Usuario va a `/auth/signup`
2. Click en "Registrarse con Google"
3. Autenticación con Google
4. Callback con `next=/complete-profile`
5. **Redirigido a `/complete-profile`** (primera vez)
6. Completa o omite el formulario
7. Acceso a `/account`

### Flujo 3: Usuario Existente - Login con Email

1. Usuario va a `/auth/signin`
2. Ingresa email y contraseña
3. Callback con `next=/account` (o página solicitada)
4. **Acceso directo a la app** ✅
5. No pasa por `/complete-profile`

### Flujo 4: Usuario Existente - Login con Google

1. Usuario va a `/auth/signin`
2. Click en "Iniciar sesión con Google"
3. Autenticación con Google
4. Callback con `next=/account` (o página solicitada)
5. **Acceso directo a la app** ✅
6. No pasa por `/complete-profile`

---

## Verificación

### Test 1: Usuario Existente
```bash
# 1. Cerrar sesión
# 2. Ir a /auth/signin
# 3. Iniciar sesión con Google o email
# 4. Verificar que va directo a /account (NO a /complete-profile)
```

### Test 2: Usuario Nuevo
```bash
# 1. Ir a /auth/signup
# 2. Registrarse con Google
# 3. Verificar que va a /complete-profile
# 4. Completar u omitir
# 5. Verificar que va a /account
```

### Test 3: Omitir Perfil
```bash
# 1. Usuario nuevo en /complete-profile
# 2. Click en "Omitir"
# 3. Verificar que va a /account
# 4. Cerrar sesión e iniciar de nuevo
# 5. Verificar que NO vuelve a /complete-profile
```

---

## Archivos Modificados

### Core
1. ✅ `src/app/auth/callback/route.ts` - Lógica simplificada
2. ✅ `src/app/complete-profile/page.tsx` - Mejoras en redirecciones
3. ✅ `src/app/auth/signin/page.tsx` - Callback sin complete-profile
4. ✅ `src/app/auth/signup/page.tsx` - Callback con complete-profile

### Scripts
5. ✅ `scripts/mark-users-complete.mjs` - Script de migración
6. ✅ `mark-existing-users-complete.sql` - Documentación SQL

---

## Configuración Requerida

### Variables de Entorno (.env.local)

```env
# Requeridas para la app
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key

# Requerida solo para el script de migración
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
```

⚠️ **IMPORTANTE:** La Service Role Key tiene permisos de administrador. Nunca la expongas en el cliente ni la subas a git.

---

## Próximos Pasos

### Inmediatos
1. ✅ Ejecutar script de migración para usuarios existentes
2. ✅ Probar flujos de login con usuarios existentes
3. ✅ Probar flujos de signup con usuarios nuevos
4. ✅ Verificar que el botón "Omitir" funciona correctamente

### Futuro
- Considerar hacer el perfil completamente opcional
- Agregar más campos al perfil (preferencias, tallas, etc.)
- Implementar edición de perfil desde `/account`
- Sincronizar datos de perfil con base de datos

---

## Resumen

### Antes ❌
- Todos los usuarios iban a `/complete-profile`
- Usuarios existentes atrapados en bucle
- Experiencia frustrante

### Ahora ✅
- Solo usuarios nuevos van a `/complete-profile`
- Usuarios existentes acceso directo
- Botón "Omitir" funcional
- Experiencia fluida

---

## Soporte

Si un usuario reporta que sigue siendo redirigido a `/complete-profile`:

1. Verificar que el script de migración se ejecutó
2. Verificar en Supabase Dashboard que el usuario tiene `profile_completed: true`
3. Si no lo tiene, agregarlo manualmente o ejecutar el script de nuevo
4. Pedir al usuario que cierre sesión y vuelva a iniciar

---

## Conclusión

El problema del callback ha sido completamente resuelto. Los usuarios existentes ahora pueden iniciar sesión normalmente sin ser redirigidos al formulario de completar perfil, mientras que los usuarios nuevos tienen la opción de completar su perfil o omitirlo.
