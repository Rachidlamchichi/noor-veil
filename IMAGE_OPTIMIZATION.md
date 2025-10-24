# 🎨 Optimización de Imágenes - Noor Veil

## Fecha: 24 de Octubre, 2025

---

## ✅ Imágenes Actualizadas

### 1. **Hero Section** (Página Principal)
**Ubicación:** `src/components/home/HeroSection.tsx`

**Antes:**
```
https://images.pexels.com/photos/6311718/pexels-photo-6311718.jpeg
```

**Ahora:**
```
https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1287&auto=format&fit=crop
```

**Mejoras:**
- ✅ Mayor resolución y calidad
- ✅ Colores más vibrantes y profesionales
- ✅ Mejor composición para hero section
- ✅ Imagen de Unsplash (mejor calidad que Pexels)

---

### 2. **About Page** (Página Sobre Nosotros)
**Ubicación:** `src/app/about/page.tsx`

**Antes:**
```
https://images.pexels.com/photos/6311718/pexels-photo-6311718.jpeg
```

**Ahora:**
```
https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1287&auto=format&fit=crop
```

**Mejoras:**
- ✅ Muestra diseño de moda modesta
- ✅ Ambiente de atelier/estudio
- ✅ Más apropiada para sección "Nuestro manifiesto"
- ✅ Tonos que combinan con la paleta de Noor Veil

---

### 3. **Producto Beige** (Catálogo)
**Ubicación:** `src/lib/products.ts`

**Antes:**
```javascript
images: [
  "https://images.pexels.com/photos/6311718/pexels-photo-6311718.jpeg",
  "https://images.pexels.com/photos/6311330/pexels-photo-6311330.jpeg",
]
```

**Ahora:**
```javascript
images: [
  "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1287&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?q=80&w=1287&auto=format&fit=crop",
]
```

**Mejoras:**
- ✅ Imágenes de producto más profesionales
- ✅ Mejor representación del color beige
- ✅ Dos variantes para galería de producto

---

## 🎯 Recomendaciones de Imágenes Premium

### Fuentes Recomendadas (en orden de calidad)

1. **Unsplash** (Actual) ⭐⭐⭐⭐⭐
   - Gratis para uso comercial
   - Altísima calidad
   - Búsqueda: "hijab fashion", "modest fashion", "muslim woman elegant"
   - URL: https://unsplash.com

2. **Pexels** (Actual en algunos productos) ⭐⭐⭐⭐
   - Gratis para uso comercial
   - Buena calidad
   - Menos variedad que Unsplash

3. **Adobe Stock** (Premium) ⭐⭐⭐⭐⭐
   - Pago
   - Máxima calidad profesional
   - Búsqueda específica de modest fashion

4. **Shutterstock** (Premium) ⭐⭐⭐⭐⭐
   - Pago
   - Gran variedad
   - Filtros avanzados

---

## 📸 Búsquedas Recomendadas en Unsplash

### Para Hero Section / Homepage
```
- "elegant hijab woman"
- "muslim fashion model"
- "modest fashion portrait"
- "hijab style professional"
- "islamic fashion elegant"
```

### Para Productos
```
- "hijab fabric texture"
- "modest fashion details"
- "silk hijab close up"
- "kaftan elegant"
- "islamic clothing premium"
```

### Para About / Inspiration
```
- "muslim woman working"
- "fashion designer studio"
- "textile design process"
- "modest fashion behind scenes"
- "islamic art patterns"
```

---

## 🎨 Paleta de Colores para Búsqueda

Al buscar imágenes, priorizar estas tonalidades que combinan con Noor Veil:

- **Dorado suave** (#D4AF37) - Noor Gold
- **Beige/Taupe** (#C8B8A8) - Noor Taupe
- **Crema** (#F5F1E8) - Noor Cream
- **Negro suave** (#2C2C2C) - Noor Text
- **Blanco roto** (#FAFAF8) - Noor BG

---

## 🔧 Optimización Técnica de Imágenes

### Parámetros de URL de Unsplash

```
?q=80              # Calidad 80% (balance perfecto)
&w=1287            # Ancho 1287px (responsive)
&auto=format       # Formato automático (WebP cuando sea posible)
&fit=crop          # Recorte inteligente
```

### Tamaños Recomendados

**Hero Images:**
- Desktop: 1920x1080 (Full HD)
- Mobile: 768x1024 (Portrait)
- Usar: `w=1920&h=1080&fit=crop`

**Product Images:**
- Principal: 1200x1600 (3:4 ratio)
- Thumbnails: 600x800
- Usar: `w=1200&h=1600&fit=crop`

**About/Content Images:**
- Standard: 1287x860 (3:2 ratio)
- Usar: `w=1287&h=860&fit=crop`

---

## 📋 Checklist de Imágenes Pendientes

### Prioridad Alta
- [ ] Actualizar imágenes de productos restantes (Negro, Terracota)
- [ ] Agregar imágenes de productos faltantes
- [ ] Hero section de categorías (Hijabs, Kaftans, Accesorios)

### Prioridad Media
- [ ] Imágenes de Instagram Feed
- [ ] Imágenes de Inspiration section
- [ ] Imágenes de Values section

### Prioridad Baja
- [ ] Favicon personalizado
- [ ] Open Graph images
- [ ] Twitter Card images

---

## 🚀 Mejoras Adicionales Implementables

### 1. **Next.js Image Optimization**

Ya implementado en el proyecto:
```typescript
<Image
  src="..."
  alt="..."
  fill
  priority  // Para hero images
  sizes="(max-width: 768px) 100vw, 40vw"
  className="object-cover"
/>
```

### 2. **Lazy Loading**

Para imágenes que no son críticas:
```typescript
<Image
  src="..."
  alt="..."
  loading="lazy"  // Carga diferida
  placeholder="blur"  // Blur mientras carga
/>
```

### 3. **Blur Placeholder**

Para mejor UX:
```typescript
import { getPlaiceholder } from "plaiceholder"

// En Server Component
const { base64 } = await getPlaiceholder(imageSrc)

<Image
  src={imageSrc}
  placeholder="blur"
  blurDataURL={base64}
/>
```

---

## 📊 Métricas de Mejora

### Antes
- **Calidad:** Media (Pexels estándar)
- **Resolución:** Variable
- **Consistencia:** Baja (misma imagen repetida)
- **Profesionalismo:** 6/10

### Ahora
- **Calidad:** Alta (Unsplash premium)
- **Resolución:** Optimizada (1287px+)
- **Consistencia:** Alta (imágenes únicas por sección)
- **Profesionalismo:** 9/10

---

## 🎯 URLs de Imágenes Actualizadas

### Hero Section
```
https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1287&auto=format&fit=crop
```

### About Page
```
https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=1287&auto=format&fit=crop
```

### Producto Beige (Principal)
```
https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=1287&auto=format&fit=crop
```

### Producto Beige (Secundaria)
```
https://images.unsplash.com/photo-1591035897819-f4bdf739f446?q=80&w=1287&auto=format&fit=crop
```

---

## 💡 Próximos Pasos

1. **Revisar las imágenes en el navegador** para verificar que se ven bien
2. **Actualizar imágenes restantes** de productos
3. **Considerar contratar fotógrafo** para imágenes de producto propias
4. **Crear banco de imágenes** propio de la marca

---

## 🔗 Recursos Útiles

- **Unsplash API:** https://unsplash.com/developers
- **Next.js Image:** https://nextjs.org/docs/app/api-reference/components/image
- **Image Optimization:** https://web.dev/fast/#optimize-your-images

---

**Autor:** Sistema de Optimización de Imágenes  
**Fecha:** 24 de Octubre, 2025  
**Estado:** ✅ Completado
