#!/usr/bin/env node

/**
 * Script para marcar todos los usuarios existentes como que tienen perfil completado
 * 
 * Uso:
 * 1. Asegúrate de tener SUPABASE_SERVICE_ROLE_KEY en tu .env.local
 * 2. Ejecuta: node scripts/mark-users-complete.mjs
 */

import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Cargar variables de entorno
config({ path: join(__dirname, '..', '.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: Faltan variables de entorno')
  console.error('Asegúrate de tener:')
  console.error('- NEXT_PUBLIC_SUPABASE_URL')
  console.error('- SUPABASE_SERVICE_ROLE_KEY')
  console.error('\nLa Service Role Key se encuentra en:')
  console.error('Supabase Dashboard > Settings > API > service_role key')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function markExistingUsersComplete() {
  console.log('🔍 Obteniendo lista de usuarios...\n')

  try {
    // Obtener todos los usuarios
    const { data: { users }, error } = await supabase.auth.admin.listUsers()
    
    if (error) {
      console.error('❌ Error obteniendo usuarios:', error.message)
      return
    }

    if (!users || users.length === 0) {
      console.log('ℹ️  No se encontraron usuarios')
      return
    }

    console.log(`📊 Encontrados ${users.length} usuarios\n`)

    let updated = 0
    let skipped = 0
    let errors = 0

    // Actualizar cada usuario
    for (const user of users) {
      const email = user.email || 'sin email'
      const hasCompleted = user.user_metadata?.profile_completed === true

      if (hasCompleted) {
        console.log(`⏭️  ${email} - Ya tiene perfil completado`)
        skipped++
        continue
      }

      try {
        const { error: updateError } = await supabase.auth.admin.updateUserById(
          user.id,
          {
            user_metadata: {
              ...user.user_metadata,
              profile_completed: true
            }
          }
        )

        if (updateError) {
          console.error(`❌ ${email} - Error: ${updateError.message}`)
          errors++
        } else {
          console.log(`✅ ${email} - Marcado como completado`)
          updated++
        }
      } catch (err) {
        console.error(`❌ ${email} - Error inesperado:`, err.message)
        errors++
      }
    }

    console.log('\n' + '='.repeat(50))
    console.log('📈 Resumen:')
    console.log(`   Total de usuarios: ${users.length}`)
    console.log(`   ✅ Actualizados: ${updated}`)
    console.log(`   ⏭️  Omitidos (ya completados): ${skipped}`)
    console.log(`   ❌ Errores: ${errors}`)
    console.log('='.repeat(50))

    if (updated > 0) {
      console.log('\n✨ ¡Proceso completado exitosamente!')
      console.log('Los usuarios ahora pueden iniciar sesión sin ser redirigidos a completar perfil.')
    }

  } catch (error) {
    console.error('❌ Error fatal:', error.message)
    process.exit(1)
  }
}

// Ejecutar el script
console.log('🚀 Iniciando proceso de actualización de usuarios...\n')
markExistingUsersComplete()
  .then(() => {
    console.log('\n👋 Script finalizado')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n💥 Error fatal:', error)
    process.exit(1)
  })
