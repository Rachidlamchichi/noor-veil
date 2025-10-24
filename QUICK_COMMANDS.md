# ⚡ Comandos Rápidos - Noor Veil

## 🚀 Setup Inicial (Solo una vez)

```bash
# 1. Inicializar Git
git init
git add .
git commit -m "Initial commit: Noor Veil Platform"

# 2. Conectar con GitHub (reemplaza TU-USUARIO)
git remote add origin https://github.com/TU-USUARIO/noor-veil.git
git branch -M main
git push -u origin main
```

---

## 📝 Workflow Diario

```bash
# Ver cambios
git status

# Añadir todos los cambios
git add .

# Commit con mensaje
git commit -m "Descripción de los cambios"

# Push a GitHub (Vercel hará deploy automático)
git push origin main
```

---

## 🔄 Comandos Git Útiles

```bash
# Ver historial de commits
git log --oneline

# Ver diferencias
git diff

# Deshacer cambios no commiteados
git checkout -- .

# Ver ramas
git branch

# Crear nueva rama
git checkout -b feature/nueva-funcionalidad

# Cambiar de rama
git checkout main

# Merge de rama
git merge feature/nueva-funcionalidad

# Eliminar rama
git branch -d feature/nueva-funcionalidad

# Ver remotes
git remote -v

# Pull cambios del remoto
git pull origin main
```

---

## 📦 Comandos NPM

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build de producción
npm run build

# Iniciar producción localmente
npm start

# Lint
npm run lint

# Lint y fix
npm run lint --fix
```

---

## 🚀 Vercel CLI (Opcional)

```bash
# Instalar Vercel CLI globalmente
npm i -g vercel

# Login
vercel login

# Deploy preview
vercel

# Deploy a producción
vercel --prod

# Ver logs en tiempo real
vercel logs

# Ver lista de deployments
vercel ls

# Ver información del proyecto
vercel inspect

# Eliminar deployment
vercel remove [deployment-url]

# Añadir variable de entorno
vercel env add VARIABLE_NAME

# Ver variables de entorno
vercel env ls
```

---

## 🗂️ Comandos de Proyecto

```bash
# Limpiar caché de Next.js
rm -rf .next

# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install

# Ver tamaño del build
npm run build
# Luego busca "First Load JS" en el output
```

---

## 🔍 Debugging

```bash
# Ver errores de TypeScript
npx tsc --noEmit

# Ver errores de ESLint
npm run lint

# Analizar bundle
npm run build
# Luego revisa el output de "Route (app)"
```

---

## 📊 Workflow Completo de Feature

```bash
# 1. Crear rama para nueva feature
git checkout -b feature/nombre-feature

# 2. Hacer cambios en el código
# ... editar archivos ...

# 3. Ver cambios
git status
git diff

# 4. Añadir cambios
git add .

# 5. Commit
git commit -m "feat: descripción de la feature"

# 6. Push de la rama
git push origin feature/nombre-feature

# 7. En GitHub, crear Pull Request

# 8. Después de merge, volver a main
git checkout main
git pull origin main

# 9. Eliminar rama local
git branch -d feature/nombre-feature
```

---

## 🐛 Troubleshooting

```bash
# Si hay conflictos al hacer pull
git pull origin main
# Resolver conflictos manualmente
git add .
git commit -m "fix: resolve merge conflicts"
git push origin main

# Si necesitas deshacer el último commit (sin perder cambios)
git reset --soft HEAD~1

# Si necesitas deshacer el último commit (perdiendo cambios)
git reset --hard HEAD~1

# Si necesitas volver a un commit específico
git log --oneline  # Ver lista de commits
git reset --hard [commit-hash]

# Si necesitas limpiar archivos no trackeados
git clean -fd
```

---

## 📋 Convenciones de Commits

```bash
# Features
git commit -m "feat: add new homepage design"

# Fixes
git commit -m "fix: resolve login redirect issue"

# Documentation
git commit -m "docs: update README with deployment guide"

# Style
git commit -m "style: format code with prettier"

# Refactor
git commit -m "refactor: simplify auth middleware"

# Performance
git commit -m "perf: optimize image loading"

# Tests
git commit -m "test: add unit tests for cart store"

# Chore
git commit -m "chore: update dependencies"
```

---

## 🎯 Comandos para Producción

```bash
# Verificar que el build funciona
npm run build
npm start

# Verificar que no hay errores de TypeScript
npx tsc --noEmit

# Verificar que no hay errores de ESLint
npm run lint

# Hacer deploy
git add .
git commit -m "chore: prepare for production"
git push origin main

# Vercel hará deploy automáticamente
```

---

## 📱 Comandos de Vercel Dashboard

Desde la terminal, puedes:

```bash
# Ver URL del proyecto
vercel ls

# Ver logs del último deployment
vercel logs

# Ver información del dominio
vercel domains ls

# Añadir dominio personalizado
vercel domains add tudominio.com

# Ver variables de entorno
vercel env ls

# Añadir variable de entorno
vercel env add NOMBRE_VARIABLE production

# Remover variable de entorno
vercel env rm NOMBRE_VARIABLE production
```

---

## 🔐 Comandos de Seguridad

```bash
# Verificar vulnerabilidades en dependencias
npm audit

# Arreglar vulnerabilidades automáticamente
npm audit fix

# Ver dependencias desactualizadas
npm outdated

# Actualizar dependencias
npm update

# Actualizar una dependencia específica
npm install package-name@latest
```

---

## 📊 Comandos de Análisis

```bash
# Ver tamaño de node_modules
du -sh node_modules

# Ver tamaño del build
du -sh .next

# Contar líneas de código
find src -name '*.tsx' -o -name '*.ts' | xargs wc -l

# Ver estructura del proyecto
tree -I 'node_modules|.next' -L 3
```

---

## 💡 Tips Rápidos

### Hacer cambios rápidos:
```bash
git add . && git commit -m "quick fix" && git push
```

### Ver último commit:
```bash
git show
```

### Ver cambios de un archivo específico:
```bash
git log -p -- src/app/page.tsx
```

### Buscar en commits:
```bash
git log --grep="login"
```

### Ver quién cambió una línea:
```bash
git blame src/app/page.tsx
```

---

## 🎉 Workflow Recomendado

### Desarrollo Local:
1. `git checkout -b feature/nueva-feature`
2. Hacer cambios
3. `npm run dev` para probar
4. `npm run lint` para verificar
5. `git add . && git commit -m "feat: nueva feature"`
6. `git push origin feature/nueva-feature`

### Deploy a Producción:
1. `git checkout main`
2. `git merge feature/nueva-feature`
3. `npm run build` para verificar
4. `git push origin main`
5. Vercel hace deploy automático

---

**Guarda este archivo para referencia rápida!** 📌
