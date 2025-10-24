# 🚀 Guía Rápida: GitHub + Vercel Deployment

## Fecha: 24 de Octubre, 2025

---

## ✅ Pre-requisitos

Antes de empezar, asegúrate de tener:
- ✅ Cuenta de GitHub
- ✅ Cuenta de Vercel (puedes usar tu cuenta de GitHub)
- ✅ Cuenta de Supabase
- ✅ Git instalado en tu computadora

---

## 📋 Paso 1: Preparar el Repositorio Local

### 1.1 Inicializar Git (si no está inicializado)

```bash
cd c:\Users\rlamc\CascadeProjects\noor-veil

# Inicializar repositorio
git init

# Añadir todos los archivos
git add .

# Primer commit
git commit -m "Initial commit: Noor Veil E-commerce Platform"
```

### 1.2 Verificar archivos importantes

Asegúrate de que estos archivos existan:
- ✅ `.gitignore` - Para ignorar archivos sensibles
- ✅ `env.example` - Ejemplo de variables de entorno
- ✅ `README.md` - Documentación del proyecto
- ✅ `package.json` - Dependencias del proyecto

---

## 📋 Paso 2: Crear Repositorio en GitHub

### 2.1 Crear nuevo repositorio

1. Ve a [github.com](https://github.com)
2. Click en el botón **"New"** o **"+"** → **"New repository"**
3. Completa los datos:
   - **Repository name**: `noor-veil`
   - **Description**: `E-commerce platform for modest fashion - Built with Next.js 16, Supabase, and Tailwind CSS`
   - **Visibility**: Elige **Public** o **Private**
   - **NO marques** "Initialize this repository with a README" (ya tenemos uno)
4. Click en **"Create repository"**

### 2.2 Conectar repositorio local con GitHub

GitHub te mostrará comandos, pero aquí están adaptados:

```bash
# Añadir remote origin
git remote add origin https://github.com/TU-USUARIO/noor-veil.git

# Renombrar branch a main (si es necesario)
git branch -M main

# Push inicial
git push -u origin main
```

**Nota**: Reemplaza `TU-USUARIO` con tu nombre de usuario de GitHub.

---

## 📋 Paso 3: Configurar Supabase

### 3.1 Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com)
2. Click en **"New project"**
3. Completa los datos:
   - **Name**: `noor-veil`
   - **Database Password**: Genera una contraseña segura (guárdala)
   - **Region**: Elige la más cercana a tus usuarios
4. Click en **"Create new project"**
5. Espera 2-3 minutos a que se cree el proyecto

### 3.2 Obtener credenciales

1. En el Dashboard de Supabase, ve a **Settings** → **API**
2. Copia y guarda:
   - **Project URL**: `https://tu-proyecto.supabase.co`
   - **anon public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (¡Mantén esto secreto!)

### 3.3 Configurar Google OAuth

1. En Supabase Dashboard → **Authentication** → **Providers**
2. Busca **Google** y haz click en **Enable**
3. Necesitarás configurar Google Cloud Console:

#### Configurar Google Cloud Console:

1. Ve a [console.cloud.google.com](https://console.cloud.google.com)
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **APIs & Services** → **Credentials**
4. Click en **"Create Credentials"** → **"OAuth 2.0 Client ID"**
5. Si es la primera vez, configura la pantalla de consentimiento:
   - **User Type**: External
   - **App name**: Noor Veil
   - **User support email**: Tu email
   - **Developer contact**: Tu email
6. Vuelve a **Credentials** → **Create OAuth 2.0 Client ID**
7. **Application type**: Web application
8. **Name**: Noor Veil Production
9. **Authorized redirect URIs**: Añade estas URLs:
   ```
   https://tu-proyecto.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback
   ```
10. Click en **"Create"**
11. Copia el **Client ID** y **Client Secret**

#### Volver a Supabase:

1. Pega el **Client ID** y **Client Secret** en Supabase
2. Click en **"Save"**

---

## 📋 Paso 4: Deploy en Vercel

### 4.1 Conectar GitHub con Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Click en **"Sign Up"** o **"Log In"**
3. Selecciona **"Continue with GitHub"**
4. Autoriza a Vercel para acceder a tus repositorios

### 4.2 Importar proyecto

1. En Vercel Dashboard, click en **"Add New..."** → **"Project"**
2. Busca el repositorio **"noor-veil"**
3. Click en **"Import"**

### 4.3 Configurar proyecto

1. **Framework Preset**: Next.js (se detecta automáticamente)
2. **Root Directory**: `./` (dejar por defecto)
3. **Build Command**: `npm run build` (por defecto)
4. **Output Directory**: `.next` (por defecto)

### 4.4 Configurar variables de entorno

Antes de hacer deploy, añade las variables de entorno:

1. Expande **"Environment Variables"**
2. Añade las siguientes variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key-aqui
SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key-aqui
```

**Importante**: Reemplaza los valores con los que copiaste de Supabase.

3. Click en **"Deploy"**

### 4.5 Esperar deployment

- Vercel empezará a construir tu proyecto
- Esto tomará 2-5 minutos
- Verás logs en tiempo real del proceso

---

## 📋 Paso 5: Configurar URLs de Callback

### 5.1 Obtener URL de Vercel

Una vez que el deployment termine:
1. Vercel te mostrará la URL de tu sitio: `https://noor-veil-xxx.vercel.app`
2. Copia esta URL

### 5.2 Actualizar Supabase

1. Ve a Supabase Dashboard → **Authentication** → **URL Configuration**
2. En **Site URL**, añade: `https://noor-veil-xxx.vercel.app`
3. En **Redirect URLs**, añade:
   ```
   https://noor-veil-xxx.vercel.app/auth/callback
   https://noor-veil-xxx.vercel.app/*
   ```
4. Click en **"Save"**

### 5.3 Actualizar Google OAuth

1. Ve a Google Cloud Console → **Credentials**
2. Edita tu OAuth 2.0 Client ID
3. En **Authorized redirect URIs**, añade:
   ```
   https://noor-veil-xxx.vercel.app/auth/callback
   ```
4. Click en **"Save"**

---

## 📋 Paso 6: Verificar Deployment

### 6.1 Probar la aplicación

1. Visita tu URL de Vercel: `https://noor-veil-xxx.vercel.app`
2. Deberías ver la página de login
3. Prueba:
   - ✅ Registro con email/password
   - ✅ Login con email/password
   - ✅ Login con Google
   - ✅ Navegación entre páginas
   - ✅ Carrito de compras

### 6.2 Verificar logs

Si algo no funciona:
1. En Vercel Dashboard → Tu proyecto → **"Deployments"**
2. Click en el deployment más reciente
3. Ve a la pestaña **"Logs"** para ver errores

---

## 📋 Paso 7: Configurar Dominio Personalizado (Opcional)

### 7.1 Añadir dominio en Vercel

1. En Vercel Dashboard → Tu proyecto → **"Settings"** → **"Domains"**
2. Click en **"Add"**
3. Ingresa tu dominio: `noorveil.com`
4. Vercel te dará instrucciones para configurar DNS

### 7.2 Configurar DNS

En tu proveedor de dominio (GoDaddy, Namecheap, etc.):
1. Añade un registro **A** apuntando a la IP de Vercel
2. O añade un registro **CNAME** apuntando a `cname.vercel-dns.com`

### 7.3 Actualizar URLs

Una vez que el dominio esté activo:
1. Actualiza las URLs en Supabase (Site URL y Redirect URLs)
2. Actualiza las URLs en Google OAuth (Authorized redirect URIs)

---

## 🔄 Workflow de Desarrollo

### Para hacer cambios y actualizar:

```bash
# 1. Hacer cambios en el código
# 2. Commit
git add .
git commit -m "Descripción de los cambios"

# 3. Push a GitHub
git push origin main

# 4. Vercel detectará el push y hará deploy automáticamente
```

**¡Eso es todo!** Vercel hará deploy automático cada vez que hagas push a la rama `main`.

---

## 🎯 Comandos Útiles

### Git

```bash
# Ver estado
git status

# Ver historial
git log --oneline

# Crear nueva rama
git checkout -b feature/nueva-funcionalidad

# Cambiar de rama
git checkout main

# Merge de rama
git merge feature/nueva-funcionalidad

# Ver remotes
git remote -v
```

### Vercel CLI (Opcional)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy desde local
vercel

# Deploy a producción
vercel --prod

# Ver logs
vercel logs

# Ver lista de deployments
vercel ls
```

---

## 🐛 Troubleshooting

### Error: "Failed to compile"

**Solución**:
1. Verifica que no haya errores de TypeScript localmente
2. Ejecuta `npm run build` localmente para ver errores
3. Revisa los logs en Vercel Dashboard

### Error: "Supabase connection failed"

**Solución**:
1. Verifica que las variables de entorno estén correctas en Vercel
2. Asegúrate de que las URLs no tengan espacios ni caracteres extra
3. Verifica que el proyecto de Supabase esté activo

### Error: "Google OAuth not working"

**Solución**:
1. Verifica que las redirect URIs en Google Cloud Console sean correctas
2. Asegúrate de que el Client ID y Secret estén correctos en Supabase
3. Verifica que las URLs de callback en Supabase incluyan tu dominio de Vercel

### Error: "Module not found"

**Solución**:
1. Ejecuta `npm install` localmente
2. Verifica que todas las dependencias estén en `package.json`
3. Haz commit y push de `package-lock.json`

---

## 📊 Checklist Final

### Pre-Deployment
- [ ] Código commiteado en Git
- [ ] Repositorio creado en GitHub
- [ ] Código pusheado a GitHub
- [ ] Proyecto de Supabase creado
- [ ] Google OAuth configurado
- [ ] Variables de entorno preparadas

### Deployment
- [ ] Proyecto importado en Vercel
- [ ] Variables de entorno configuradas en Vercel
- [ ] Deployment exitoso
- [ ] URLs de callback actualizadas en Supabase
- [ ] URLs de callback actualizadas en Google OAuth

### Post-Deployment
- [ ] Sitio accesible en URL de Vercel
- [ ] Login funciona correctamente
- [ ] Registro funciona correctamente
- [ ] Google OAuth funciona
- [ ] Navegación entre páginas funciona
- [ ] Carrito de compras funciona
- [ ] Imágenes se cargan correctamente

---

## 🎉 ¡Listo!

Tu aplicación Noor Veil ahora está:
- ✅ En GitHub (control de versiones)
- ✅ Desplegada en Vercel (hosting)
- ✅ Conectada con Supabase (autenticación y base de datos)
- ✅ Con Google OAuth funcionando
- ✅ Con deployment automático configurado

**Cada vez que hagas push a GitHub, Vercel actualizará automáticamente tu sitio.**

---

## 📞 Recursos Adicionales

- **Documentación de Vercel**: https://vercel.com/docs
- **Documentación de Supabase**: https://supabase.com/docs
- **Documentación de Next.js**: https://nextjs.org/docs
- **GitHub Guides**: https://guides.github.com

---

**¿Necesitas ayuda?** Revisa los logs en Vercel Dashboard o los errores en la consola del navegador.

**Estado**: ✅ GUÍA COMPLETA  
**Tiempo estimado**: 30-45 minutos  
**Dificultad**: Intermedia
