/**
 * Configuración centralizada de rutas
 * Define rutas públicas, protegidas y de autenticación
 */

/**
 * Rutas públicas que no requieren autenticación
 */
export const PUBLIC_ROUTES = [
  '/auth/signin',
  '/auth/signup',
  '/auth/callback',
  '/auth/auth-code-error',
  '/auth/forgot-password',
  '/auth/reset-password',
] as const

/**
 * Rutas de API que no requieren autenticación
 */
export const PUBLIC_API_ROUTES = [
  '/api/auth',
  '/api/webhook',
] as const

/**
 * Rutas de archivos estáticos
 */
export const STATIC_ROUTES = [
  '/_next',
  '/favicon.ico',
  '/robots.txt',
  '/sitemap.xml',
] as const

/**
 * Extensiones de archivos estáticos
 */
export const STATIC_EXTENSIONS = [
  'svg',
  'png',
  'jpg',
  'jpeg',
  'gif',
  'webp',
  'ico',
  'woff',
  'woff2',
  'ttf',
  'eot',
] as const

/**
 * Rutas protegidas que requieren autenticación
 */
export const PROTECTED_ROUTES = [
  '/account',
  '/perfil',
  '/cart',
  '/checkout',
  '/shop',
  '/about',
  '/contact',
  '/wishlist',
  '/orders',
] as const

/**
 * Rutas de autenticación
 */
export const AUTH_ROUTES = {
  SIGNIN: '/auth/signin',
  SIGNUP: '/auth/signup',
  CALLBACK: '/auth/callback',
  ERROR: '/auth/auth-code-error',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
  COMPLETE_PROFILE: '/complete-profile',
} as const

/**
 * Rutas de redirección por defecto
 */
export const DEFAULT_REDIRECTS = {
  AFTER_SIGNIN: '/account',
  AFTER_SIGNUP: '/complete-profile',
  AFTER_SIGNOUT: '/auth/signin',
  UNAUTHORIZED: '/auth/signin',
} as const

/**
 * Verifica si una ruta es pública
 */
export function isPublicRoute(pathname: string): boolean {
  return (
    PUBLIC_ROUTES.some((route) => pathname.startsWith(route)) ||
    PUBLIC_API_ROUTES.some((route) => pathname.startsWith(route)) ||
    STATIC_ROUTES.some((route) => pathname.startsWith(route))
  )
}

/**
 * Verifica si una ruta es de archivo estático
 */
export function isStaticFile(pathname: string): boolean {
  const extension = pathname.split('.').pop()?.toLowerCase()
  return extension ? STATIC_EXTENSIONS.includes(extension as any) : false
}

/**
 * Verifica si una ruta requiere autenticación
 */
export function requiresAuth(pathname: string): boolean {
  return !isPublicRoute(pathname) && !isStaticFile(pathname)
}
