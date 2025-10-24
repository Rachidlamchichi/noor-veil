# 🧪 CHECKLIST DE TESTING - NOOR VEIL

**Fecha:** ${new Date().toLocaleDateString('es-ES')}
**Objetivo:** Verificar que todas las páginas funcionan correctamente sin errores 404

---

## 📋 INSTRUCCIONES

1. Abre tu navegador en: http://localhost:3000
2. Verifica cada enlace del footer
3. Marca con ✅ si funciona correctamente
4. Marca con ❌ si hay algún error

---

## 🛍️ SECCIÓN SHOP

### Enlaces del Footer:

- [ ] Click en "Hijabs" → Debe redirigir a `/shop?category=hijabs`
- [ ] Click en "Kaftans" → Debe redirigir a `/shop?category=kaftans`
- [ ] Click en "Accesorios" → Debe redirigir a `/shop?category=accesorios`
- [ ] Click en "New In" → Debe redirigir a `/shop?sort=newest`
- [ ] Click en "Sale" → Debe redirigir a `/shop?sale=true`

**Resultado esperado:** Todas las páginas deben cargar sin error 404

---

## 📖 SECCIÓN ABOUT

### Enlaces del Footer:

- [ ] Click en "Nuestra historia" → Debe abrir `/about`
- [ ] Click en "Inspiration" → Debe abrir `/inspiration`
- [ ] Click en "Valores" → Debe abrir `/values`
- [ ] Click en "Programa de lealtad" → Debe abrir `/loyalty`

**Verificaciones adicionales:**
- [ ] `/about` muestra historia completa con imágenes
- [ ] `/inspiration` muestra artículos y eventos
- [ ] `/values` muestra 6 valores con iconos
- [ ] `/loyalty` muestra programa de puntos

---

## 🤝 SECCIÓN CUSTOMER CARE

### Enlaces del Footer:

- [ ] Click en "Envíos" → Debe abrir `/shipping`
- [ ] Click en "Devoluciones" → Debe abrir `/returns`
- [ ] Click en "FAQ" → Debe abrir `/faq`
- [ ] Click en "Contacto" → Debe abrir `/contact`

**Verificaciones adicionales:**
- [ ] `/shipping` muestra plazos y costes
- [ ] `/returns` muestra política de devoluciones
- [ ] `/faq` muestra preguntas frecuentes
- [ ] `/contact` muestra formulario funcional

---

## ⚖️ SECCIÓN LEGAL (Bottom Bar)

### Enlaces del Footer:

- [ ] Click en "Privacidad" → Debe abrir `/privacy`
- [ ] Click en "Términos" → Debe abrir `/terms`
- [ ] Click en "Cookies" → Debe abrir `/cookies`

**Verificaciones adicionales:**
- [ ] `/privacy` muestra política GDPR completa
- [ ] `/terms` muestra términos y condiciones
- [ ] `/cookies` muestra política de cookies detallada
- [ ] Todas muestran email: noorveil@hotmail.com
- [ ] Todas muestran teléfono: +34 642 830 973

---

## 🔐 AUTENTICACIÓN

### Registro (Sign Up):

1. [ ] Ir a http://localhost:3000/auth/signup
2. [ ] Verificar que aparecen estos campos:
   - [ ] Nombre completo
   - [ ] Email
   - [ ] Teléfono (opcional)
   - [ ] Dirección (opcional)
   - [ ] Contraseña
   - [ ] Confirmar contraseña
   - [ ] Checkbox: "Únete a nuestra comunidad"
   - [ ] Checkbox: "Acepto términos y condiciones"

3. [ ] Completar formulario con datos de prueba:
   ```
   Nombre: Test User
   Email: test@example.com
   Teléfono: +34 600 000 000
   Dirección: Calle Test 123, Madrid
   Contraseña: Test1234!
   Confirmar: Test1234!
   ✅ Únete a nuestra comunidad
   ✅ Acepto términos
   ```

4. [ ] Click en "Crear cuenta"
5. [ ] Debe mostrar: "¡Cuenta creada exitosamente!"
6. [ ] Si marcaste newsletter: "¡Bienvenida a la comunidad Noor Veil!"
7. [ ] Debe redirigir a `/auth/signin`

### Inicio de Sesión (Sign In):

1. [ ] Ir a http://localhost:3000/auth/signin
2. [ ] Ingresar:
   ```
   Email: test@example.com
   Contraseña: Test1234!
   ```
3. [ ] Click en "Iniciar sesión"
4. [ ] Debe mostrar: "¡Bienvenida de nuevo!"
5. [ ] Debe redirigir a `/account`

### Verificar en Supabase:

1. [ ] Ir a Supabase Dashboard → Authentication → Users
2. [ ] Verificar que aparece el usuario: test@example.com
3. [ ] Verificar que tiene metadata:
   - [ ] full_name: "Test User"
   - [ ] phone: "+34 600 000 000"
   - [ ] address: "Calle Test 123, Madrid"
   - [ ] newsletter: true

---

## 🧪 PÁGINA DE PRUEBA SUPABASE

1. [ ] Ir a http://localhost:3000/test
2. [ ] Debe mostrar:
   - [ ] "✅ Conexión exitosa con Supabase"
   - [ ] "📦 Total de productos: X"
   - [ ] JSON con productos (si hay datos)
3. [ ] Si no hay productos, debe mostrar:
   - [ ] "ℹ️ No hay productos en la base de datos"

---

## 🏠 NAVEGACIÓN PRINCIPAL

### Header:

- [ ] Click en logo "Noor Veil" → Debe ir a `/`
- [ ] Click en "Shop" → Debe ir a `/shop`
- [ ] Click en "About" → Debe ir a `/about`
- [ ] Click en "Contact" → Debe ir a `/contact`
- [ ] Click en icono de carrito → Debe ir a `/cart`
- [ ] Click en icono de usuario → Debe ir a `/auth/signin` (si no hay sesión)

### Footer:

- [ ] Todos los enlaces funcionan (verificado arriba)
- [ ] Email clickeable: noorveil@hotmail.com
- [ ] Teléfono clickeable: +34 642 830 973
- [ ] Links de redes sociales presentes

---

## 📱 RESPONSIVE

### Desktop (>1024px):

- [ ] Header completo visible
- [ ] Footer en grid de 5 columnas
- [ ] Todas las páginas se ven correctamente

### Tablet (768px - 1024px):

- [ ] Header adaptado
- [ ] Footer en grid de 2-3 columnas
- [ ] Contenido legible

### Mobile (<768px):

- [ ] Menú hamburguesa funcional
- [ ] Footer en 1 columna
- [ ] Formularios adaptados
- [ ] Botones táctiles (min 44px)

---

## 🎨 DISEÑO Y UX

### Consistencia:

- [ ] Todas las páginas usan los mismos colores (noor-gold, noor-cream, noor-text)
- [ ] Tipografía consistente (serif para títulos, sans-serif para texto)
- [ ] Espaciado uniforme
- [ ] Bordes redondeados consistentes (rounded-3xl)

### Accesibilidad:

- [ ] Todos los enlaces tienen hover states
- [ ] Contraste de colores adecuado
- [ ] Formularios tienen labels
- [ ] Errores de validación visibles

---

## 🔍 SEO

### Metadata:

- [ ] Todas las páginas tienen `<title>` único
- [ ] Todas las páginas tienen `<meta description>`
- [ ] Breadcrumbs implementados donde corresponde

---

## ⚡ PERFORMANCE

### Carga de Páginas:

- [ ] Homepage carga en <3 segundos
- [ ] Shop carga en <3 segundos
- [ ] Páginas estáticas cargan en <1 segundo
- [ ] No hay errores en consola del navegador

---

## 🐛 ERRORES COMUNES A VERIFICAR

### Errores 404:

- [ ] No hay enlaces rotos en el footer
- [ ] No hay enlaces rotos en el header
- [ ] No hay enlaces rotos en breadcrumbs

### Errores de JavaScript:

- [ ] Abrir DevTools → Console
- [ ] Navegar por todas las páginas
- [ ] Verificar que no hay errores rojos

### Errores de Supabase:

- [ ] Verificar que `.env.local` tiene las credenciales correctas
- [ ] Verificar que las tablas existen en Supabase
- [ ] Verificar que RLS está configurado

---

## ✅ RESULTADO FINAL

**Total de checks:** [ ] / [ ]
**Porcentaje de éxito:** ___%

### Errores encontrados:

1. 
2. 
3. 

### Notas adicionales:




---

**Testeado por:** _________________
**Fecha:** _________________
**Navegador:** _________________
**Dispositivo:** _________________
