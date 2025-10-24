-- Script para marcar usuarios existentes como que tienen perfil completado
-- Ejecutar este script en Supabase SQL Editor una sola vez

-- Este script actualiza el user_metadata de todos los usuarios existentes
-- para marcar profile_completed = true, evitando que sean redirigidos
-- a la página de completar perfil

-- IMPORTANTE: Este script debe ejecutarse en Supabase Dashboard > SQL Editor

-- Nota: Supabase no permite actualizar directamente auth.users desde SQL
-- Debes hacerlo desde el Dashboard de Supabase:
-- 1. Ve a Authentication > Users
-- 2. Para cada usuario existente, edita su metadata
-- 3. Agrega: { "profile_completed": true }

-- Alternativamente, puedes crear una función de migración:

CREATE OR REPLACE FUNCTION mark_existing_users_complete()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Esta función debe ser ejecutada por un admin
  -- Marca todos los usuarios existentes como que tienen perfil completado
  
  -- Nota: Necesitarás usar la API de Supabase Admin para actualizar user_metadata
  -- Este es un ejemplo de cómo estructurar la lógica
  
  RAISE NOTICE 'Para marcar usuarios existentes como completados:';
  RAISE NOTICE '1. Ve a Supabase Dashboard > Authentication > Users';
  RAISE NOTICE '2. Para cada usuario, edita User Metadata';
  RAISE NOTICE '3. Agrega: { "profile_completed": true }';
  
END;
$$;

-- Ejecutar la función
SELECT mark_existing_users_complete();

-- ALTERNATIVA: Script Node.js para ejecutar desde tu proyecto
-- Crea un archivo scripts/mark-users-complete.js:

/*
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY // Necesitas esta key

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function markExistingUsersComplete() {
  // Obtener todos los usuarios
  const { data: { users }, error } = await supabase.auth.admin.listUsers()
  
  if (error) {
    console.error('Error obteniendo usuarios:', error)
    return
  }

  console.log(`Encontrados ${users.length} usuarios`)

  // Actualizar cada usuario
  for (const user of users) {
    if (!user.user_metadata?.profile_completed) {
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
        console.error(`Error actualizando usuario ${user.email}:`, updateError)
      } else {
        console.log(`✓ Usuario ${user.email} marcado como completado`)
      }
    }
  }

  console.log('¡Proceso completado!')
}

markExistingUsersComplete()
*/
