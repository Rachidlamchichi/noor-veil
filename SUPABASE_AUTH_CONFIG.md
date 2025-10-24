# 🔐 CONFIGURACIÓN DE AUTENTICACIÓN EN SUPABASE

## ⚙️ PASO 1: Desactivar confirmación de email (para desarrollo)

1. Ve a tu proyecto en Supabase: https://supabase.com/dashboard/project/quwjzflxiadihglyaqtd

2. En el menú izquierdo, click en **"Authentication"**

3. Click en **"Providers"**

4. Click en **"Email"**

5. **DESACTIVA** estas opciones (para desarrollo):
   - ❌ **"Confirm email"** → Desactivar
   - ❌ **"Secure email change"** → Desactivar
   - ✅ **"Enable email provider"** → Activar

6. Click en **"Save"**

---

## 🧪 PASO 2: Probar el registro

1. Ve a: http://localhost:3000/auth/signup

2. Completa el formulario:
   - Nombre: Tu Nombre
   - Email: test@example.com
   - Contraseña: Test1234!
   - Confirmar contraseña: Test1234!
   - ✅ Acepto términos

3. Click en **"Crear cuenta"**

4. Deberías ver: "¡Cuenta creada exitosamente!"

---

## 🔑 PASO 3: Iniciar sesión

1. Ve a: http://localhost:3000/auth/signin

2. Ingresa:
   - Email: test@example.com
   - Contraseña: Test1234!

3. Click en **"Iniciar sesión"**

4. Deberías ser redirigido a: http://localhost:3000/account

---

## ✅ VERIFICAR QUE FUNCIONA

### En Supabase Dashboard:

1. Ve a **"Authentication" → "Users"**

2. Deberías ver tu usuario creado con:
   - Email: test@example.com
   - Created at: Fecha actual
   - Last sign in: Fecha actual

### En tu aplicación:

1. Verifica que aparece tu nombre en el header
2. Puedes acceder a `/account`
3. Puedes cerrar sesión

---

## 🚨 IMPORTANTE PARA PRODUCCIÓN

Cuando subas a producción, **DEBES ACTIVAR**:
- ✅ Confirm email
- ✅ Secure email change
- ✅ Configurar email templates
- ✅ Configurar dominio personalizado

---

## 🔧 TROUBLESHOOTING

### Error: "Email not confirmed"
- Solución: Desactiva "Confirm email" en Supabase

### Error: "Invalid login credentials"
- Solución: Verifica que el email y contraseña sean correctos
- Verifica que el usuario existe en Supabase Dashboard

### Error: "User already registered"
- Solución: Usa otro email o elimina el usuario en Dashboard

---

## 📝 PRÓXIMOS PASOS

Una vez que funcione el login:

1. ✅ Configurar Google OAuth (opcional)
2. ✅ Añadir reset password
3. ✅ Configurar email templates
4. ✅ Añadir 2FA (opcional)
