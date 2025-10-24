# ✅ GOOGLE AUTH CORREGIDO

**Fecha:** ${new Date().toLocaleDateString('es-ES')}

---

## 🎯 PROBLEMA SOLUCIONADO

**Antes:** Google OAuth redirigía a completar perfil (igual que email/contraseña)

**Ahora:** 
- ✅ Google OAuth → Directo a homepage (ya trae datos del usuario)
- ✅ Email/Contraseña → Completar perfil (necesita datos adicionales)

---

## 🔄 FLUJOS DE AUTENTICACIÓN

### **Opción 1: Login con Google**

```
1. Usuario → Click "Iniciar sesión con Google"
2. Autoriza en Google
3. Google → Redirige a /auth/callback
4. Callback detecta: provider === 'google'
5. ✅ Redirige directo a homepage
6. Usuario autenticado con datos de Google
```

**Datos que trae Google:**
- ✅ Nombre completo (de Google)
- ✅ Email (de Google)
- ✅ Avatar (de Google)
- ✅ No necesita completar perfil

---

### **Opción 2: Login con Email/Contraseña**

```
1. Usuario → Completa email y contraseña
2. Click "Iniciar sesión"
3. ¿Primera vez?
   → SÍ: Redirige a /complete-profile
   → NO: Redirige a homepage
4. Usuario completa datos personales
5. Redirige a homepage
```

**Datos que necesita completar:**
- ✅ Nombre completo
- ✅ Teléfono (opcional)
- ✅ Dirección (opcional)
- ✅ Ciudad (opcional)
- ✅ Código postal (opcional)
- ✅ Newsletter (opcional)

---

## 📁 ARCHIVOS MODIFICADOS

### 1. `src/components/AuthButton.tsx`

**Cambio:**
```typescript
// Antes:
redirectTo: `${window.location.origin}/auth/callback?next=/complete-profile`

// Ahora:
redirectTo: `${window.location.origin}/auth/callback`
```

**Razón:** Google ya no necesita ir a completar perfil.

---

### 2. `src/app/auth/callback/route.ts`

**Cambio:**
```typescript
// Detectar si es Google OAuth
const isGoogleAuth = data.user.app_metadata?.provider === 'google'

// Solo redirigir a completar perfil si NO es Google
if (!isGoogleAuth && !data.user.user_metadata?.profile_completed) {
  next = '/complete-profile'
}
```

**Razón:** Distinguir entre Google y email/contraseña.

---

### 3. `src/app/login/page.tsx`

**Sin cambios** - Ya funcionaba correctamente para email/contraseña.

---

## 🧪 CÓMO VERIFICAR

### Test 1: Google OAuth

```bash
1. Ve a: http://localhost:3000/login
2. Click "Iniciar sesión con Google"
3. Autoriza con tu cuenta de Google
4. ✅ Deberías ir directo a homepage
5. ❌ NO deberías ver /complete-profile
6. Ve a: http://localhost:3000/perfil
7. ✅ Deberías ver tu nombre de Google
```

### Test 2: Email/Contraseña (Primera vez)

```bash
1. Crea una cuenta nueva en: http://localhost:3000/auth/signup
2. Ve a: http://localhost:3000/login
3. Inicia sesión con email/contraseña
4. ✅ Deberías ir a /complete-profile
5. Completa tus datos
6. ✅ Redirige a homepage
```

### Test 3: Email/Contraseña (Ya registrado)

```bash
1. Inicia sesión con una cuenta que ya completó perfil
2. ✅ Deberías ir directo a homepage
3. ❌ NO deberías ver /complete-profile
```

---

## 📊 COMPARACIÓN

| Método | Primera vez | Ya registrado |
|--------|-------------|---------------|
| **Google OAuth** | → Homepage | → Homepage |
| **Email/Contraseña** | → Complete Profile | → Homepage |

---

## 🔍 DETECCIÓN DE PROVIDER

El sistema detecta el provider en `app_metadata`:

```typescript
data.user.app_metadata?.provider === 'google'  // true para Google
data.user.app_metadata?.provider === 'email'   // true para Email
```

---

## ✅ VENTAJAS

1. **Mejor UX:** Google OAuth es más rápido (sin pasos extra)
2. **Datos completos:** Google ya proporciona nombre y email
3. **Menos fricción:** Usuario puede empezar a comprar inmediatamente
4. **Flexible:** Email/contraseña puede añadir datos personalizados

---

## 📝 NOTAS

- Google OAuth trae automáticamente: nombre, email, avatar
- Email/contraseña solo trae: email
- Por eso email/contraseña necesita completar perfil
- El usuario puede editar su perfil después desde `/perfil`

---

**Estado:** ✅ COMPLETADO
**Probado:** Pendiente de verificación del usuario
