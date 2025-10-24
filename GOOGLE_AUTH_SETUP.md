# 🔐 CONFIGURACIÓN DE GOOGLE AUTH CON SUPABASE

## ✅ LO QUE YA ESTÁ IMPLEMENTADO

- ✅ `@supabase/ssr` instalado
- ✅ Cliente de Supabase para client-side (`utils/supabase/client.ts`)
- ✅ Cliente de Supabase para server-side (`utils/supabase/server.ts`)
- ✅ Middleware para refrescar sesiones (`utils/supabase/middleware.ts`)
- ✅ Middleware en la raíz (`middleware.ts`)
- ✅ Componente `AuthButton` con Google OAuth
- ✅ Route handler para callback (`app/auth/callback/route.ts`)
- ✅ Página de login (`app/login/page.tsx`)
- ✅ Página de perfil protegida (`app/perfil/page.tsx`)
- ✅ Homepage actualizada con mensaje de bienvenida
- ✅ Página de error de autenticación

---

## 🔧 CONFIGURACIÓN NECESARIA

### PASO 1: Configurar Google Cloud Console

1. **Ve a Google Cloud Console:**
   - https://console.cloud.google.com

2. **Crea un proyecto nuevo:**
   - Click en "Select a project" → "New Project"
   - Nombre: "Noor Veil"
   - Click en "Create"

3. **Habilita Google+ API:**
   - En el menú lateral: "APIs & Services" → "Library"
   - Busca "Google+ API"
   - Click en "Enable"

4. **Configura OAuth Consent Screen:**
   - "APIs & Services" → "OAuth consent screen"
   - User Type: "External"
   - Click "Create"
   - Completa:
     - App name: `Noor Veil`
     - User support email: `noorveil@hotmail.com`
     - Developer contact: `noorveil@hotmail.com`
   - Click "Save and Continue"
   - Scopes: Deja los defaults
   - Test users: Añade tu email para testing
   - Click "Save and Continue"

5. **Crea credenciales OAuth 2.0:**
   - "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: "Web application"
   - Name: "Noor Veil Web"
   - Authorized JavaScript origins:
     ```
     http://localhost:3000
     https://tu-dominio.com (cuando lo tengas)
     ```
   - Authorized redirect URIs:
     ```
     https://quwjzflxiadihglyaqtd.supabase.co/auth/v1/callback
     ```
   - Click "Create"
   - **GUARDA** el Client ID y Client Secret

---

### PASO 2: Configurar Supabase

1. **Ve a tu proyecto en Supabase:**
   - https://supabase.com/dashboard/project/quwjzflxiadihglyaqtd

2. **Configura Google Provider:**
   - Click en "Authentication" (menú lateral)
   - Click en "Providers"
   - Busca "Google" y click en él
   - **Activa** "Enable Sign in with Google"
   - Pega:
     - **Client ID:** (de Google Cloud Console)
     - **Client Secret:** (de Google Cloud Console)
   - Click "Save"

3. **Copia la Callback URL:**
   - En la misma pantalla, verás:
     ```
     Callback URL (for OAuth):
     https://quwjzflxiadihglyaqtd.supabase.co/auth/v1/callback
     ```
   - Esta URL ya debería estar en Google Cloud Console

4. **Configura Site URL:**
   - En Supabase: "Authentication" → "URL Configuration"
   - Site URL: `http://localhost:3000` (para desarrollo)
   - Redirect URLs: 
     ```
     http://localhost:3000/auth/callback
     http://localhost:3000/**
     ```
   - Click "Save"

---

### PASO 3: Verificar Variables de Entorno

Tu archivo `.env.local` debe tener:

```env
# SUPABASE
NEXT_PUBLIC_SUPABASE_URL=https://quwjzflxiadihglyaqtd.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1d2p6Zmx4aWFkaWhnbHlhcXRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyMjUyMjAsImV4cCI6MjA3NjgwMTIyMH0.suAevJdjugp-tv4jFO9IQ3bBu9HDXCiy4Ks90uNLZFI

# SUPABASE SERVICE ROLE (solo para operaciones de servidor)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF1d2p6Zmx4aWFkaWhnbHlhcXRkIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MTIyNTIyMCwiZXhwIjoyMDc2ODAxMjIwfQ.nUO8ywRYWgb0DYoA62xU430et17jpMVNDrmXS2Fs0gg
```

---

## 🧪 PROBAR LA AUTENTICACIÓN

### Opción 1: Página de Login

1. **Reinicia el servidor:**
   ```bash
   npm run dev
   ```

2. **Ve a la página de login:**
   ```
   http://localhost:3000/login
   ```

3. **Click en "Iniciar sesión con Google"**

4. **Selecciona tu cuenta de Google**

5. **Deberías ser redirigido a:**
   ```
   http://localhost:3000/
   ```

6. **Verás un mensaje de bienvenida con tu email**

### Opción 2: Desde la Homepage

1. **Ve a:**
   ```
   http://localhost:3000
   ```

2. **Verás una sección con "Únete a la comunidad Noor Veil"**

3. **Click en el botón de Google**

4. **Inicia sesión**

5. **La página se actualizará mostrando:**
   ```
   ¡Bienvenida de nuevo, [tu-nombre]!
   ```

### Opción 3: Acceder a ruta protegida

1. **Intenta acceder a:**
   ```
   http://localhost:3000/perfil
   ```

2. **Si no estás autenticado, serás redirigido a `/login`**

3. **Inicia sesión con Google**

4. **Serás redirigido a `/perfil` automáticamente**

5. **Verás tu información de usuario**

---

## 📊 VERIFICAR EN SUPABASE

1. **Ve a Supabase Dashboard:**
   - https://supabase.com/dashboard/project/quwjzflxiadihglyaqtd

2. **Click en "Authentication" → "Users"**

3. **Deberías ver tu usuario con:**
   - Email de Google
   - Provider: google
   - Created at: Fecha actual

---

## 🔍 TROUBLESHOOTING

### Error: "Invalid redirect URL"

**Solución:**
1. Verifica que en Google Cloud Console tengas:
   ```
   https://quwjzflxiadihglyaqtd.supabase.co/auth/v1/callback
   ```
2. Verifica que en Supabase tengas:
   ```
   http://localhost:3000/auth/callback
   ```

### Error: "OAuth client not found"

**Solución:**
1. Verifica que copiaste correctamente el Client ID y Secret
2. Asegúrate de que el proyecto de Google Cloud está activo

### Error: "Access blocked: This app's request is invalid"

**Solución:**
1. Completa el OAuth Consent Screen en Google Cloud Console
2. Añade tu email como test user

### No redirige después del login

**Solución:**
1. Verifica que el middleware está funcionando
2. Revisa la consola del navegador para errores
3. Verifica que las cookies están habilitadas

### Usuario no aparece en Supabase

**Solución:**
1. Verifica que Google Provider está habilitado en Supabase
2. Revisa los logs en Supabase Dashboard → Logs
3. Verifica que las credenciales de Google son correctas

---

## 🎯 RUTAS DISPONIBLES

| Ruta | Descripción | Protegida |
|------|-------------|-----------|
| `/` | Homepage con mensaje de bienvenida | ❌ No |
| `/login` | Página de inicio de sesión | ❌ No |
| `/perfil` | Perfil de usuario | ✅ Sí |
| `/account` | Dashboard de cuenta | ✅ Sí |
| `/auth/callback` | Callback de OAuth | ❌ No |
| `/auth/auth-code-error` | Error de autenticación | ❌ No |

---

## 📝 NOTAS IMPORTANTES

1. **Cookies:** La autenticación usa cookies HTTP-only para seguridad

2. **Middleware:** El middleware refresca automáticamente los tokens

3. **Rutas protegidas:** Cualquier ruta que empiece con `/account` o `/perfil` está protegida

4. **Sesión persistente:** La sesión se mantiene incluso si cierras el navegador

5. **Logout:** El botón de cerrar sesión elimina las cookies y redirige a `/`

---

## 🚀 PRÓXIMOS PASOS

1. ✅ Configurar Google Cloud Console
2. ✅ Configurar Supabase Google Provider
3. ✅ Probar el login
4. ⏰ Configurar dominio de producción
5. ⏰ Actualizar redirect URLs para producción
6. ⏰ Publicar OAuth Consent Screen (para todos los usuarios)

---

**¿Necesitas ayuda? Contacta a:** noorveil@hotmail.com
