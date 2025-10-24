'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { toast } from 'sonner'

const supabase = createClient()

export default function TestAuthPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [testResults, setTestResults] = useState<any[]>([])

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    setLoading(true)
    const { data: { user: currentUser } } = await supabase.auth.getUser()
    setUser(currentUser)
    setLoading(false)
  }

  const addResult = (test: string, status: 'success' | 'error', message: string) => {
    setTestResults(prev => [...prev, { test, status, message, time: new Date().toLocaleTimeString() }])
  }

  const testSignUp = async () => {
    addResult('Sign Up', 'success', 'Iniciando prueba de registro...')
    
    const testEmail = `test${Date.now()}@example.com`
    const testPassword = 'Test1234!'
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
        options: {
          data: {
            full_name: 'Test User',
            phone: '+34 600 000 000',
            address: 'Calle Test 123, Madrid',
            newsletter: true,
          },
        },
      })

      if (error) {
        addResult('Sign Up', 'error', `Error: ${error.message}`)
        toast.error('Error en registro', { description: error.message })
      } else if (data?.user) {
        addResult('Sign Up', 'success', `✅ Usuario creado: ${testEmail}`)
        toast.success('¡Registro exitoso!', { description: `Email: ${testEmail}` })
        await checkUser()
      }
    } catch (error: any) {
      addResult('Sign Up', 'error', `Excepción: ${error.message}`)
      toast.error('Error inesperado', { description: error.message })
    }
  }

  const testSignIn = async () => {
    addResult('Sign In', 'success', 'Iniciando prueba de login...')
    
    const testEmail = 'test@example.com'
    const testPassword = 'Test1234!'
    
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: testEmail,
        password: testPassword,
      })

      if (error) {
        addResult('Sign In', 'error', `Error: ${error.message}`)
        toast.error('Error en login', { description: error.message })
      } else if (data?.user) {
        addResult('Sign In', 'success', `✅ Login exitoso: ${testEmail}`)
        toast.success('¡Login exitoso!', { description: `Bienvenido ${data.user.email}` })
        await checkUser()
      }
    } catch (error: any) {
      addResult('Sign In', 'error', `Excepción: ${error.message}`)
      toast.error('Error inesperado', { description: error.message })
    }
  }

  const testSignOut = async () => {
    addResult('Sign Out', 'success', 'Cerrando sesión...')
    
    try {
      const { error } = await supabase.auth.signOut()

      if (error) {
        addResult('Sign Out', 'error', `Error: ${error.message}`)
        toast.error('Error al cerrar sesión', { description: error.message })
      } else {
        addResult('Sign Out', 'success', '✅ Sesión cerrada correctamente')
        toast.success('Sesión cerrada')
        await checkUser()
      }
    } catch (error: any) {
      addResult('Sign Out', 'error', `Excepción: ${error.message}`)
      toast.error('Error inesperado', { description: error.message })
    }
  }

  const testSupabaseConnection = async () => {
    addResult('Supabase', 'success', 'Probando conexión a Supabase...')
    
    try {
      const { data, error } = await supabase.from('products').select('count')

      if (error) {
        addResult('Supabase', 'error', `Error: ${error.message}`)
      } else {
        addResult('Supabase', 'success', '✅ Conexión a Supabase exitosa')
      }
    } catch (error: any) {
      addResult('Supabase', 'error', `Excepción: ${error.message}`)
    }
  }

  const clearResults = () => {
    setTestResults([])
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'monospace', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>🧪 Prueba de Autenticación - Noor Veil</h1>

      {/* Estado del Usuario */}
      <div style={{ 
        padding: '1.5rem', 
        background: user ? '#d1fae5' : '#fee2e2', 
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>👤 Estado del Usuario</h2>
        {loading ? (
          <p>⏳ Cargando...</p>
        ) : user ? (
          <div>
            <p><strong>✅ Usuario autenticado</strong></p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>ID:</strong> {user.id}</p>
            <p><strong>Creado:</strong> {new Date(user.created_at).toLocaleString('es-ES')}</p>
            {user.user_metadata && (
              <div style={{ marginTop: '1rem' }}>
                <p><strong>Metadata:</strong></p>
                <pre style={{ background: '#f3f4f6', padding: '0.5rem', borderRadius: '4px', overflow: 'auto' }}>
                  {JSON.stringify(user.user_metadata, null, 2)}
                </pre>
              </div>
            )}
          </div>
        ) : (
          <p><strong>❌ No hay usuario autenticado</strong></p>
        )}
      </div>

      {/* Botones de Prueba */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>🔧 Acciones de Prueba</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button
            onClick={testSupabaseConnection}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🔌 Probar Conexión Supabase
          </button>
          
          <button
            onClick={testSignUp}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            📝 Probar Registro (Nuevo Usuario)
          </button>
          
          <button
            onClick={testSignIn}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🔑 Probar Login (test@example.com)
          </button>
          
          <button
            onClick={testSignOut}
            disabled={!user}
            style={{
              padding: '0.75rem 1.5rem',
              background: user ? '#ef4444' : '#9ca3af',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: user ? 'pointer' : 'not-allowed',
              fontWeight: 'bold'
            }}
          >
            🚪 Cerrar Sesión
          </button>
          
          <button
            onClick={clearResults}
            style={{
              padding: '0.75rem 1.5rem',
              background: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            🗑️ Limpiar Resultados
          </button>
        </div>
      </div>

      {/* Resultados de las Pruebas */}
      <div>
        <h2 style={{ marginBottom: '1rem' }}>📊 Resultados de las Pruebas</h2>
        {testResults.length === 0 ? (
          <div style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
            <p>ℹ️ No hay resultados aún. Ejecuta alguna prueba.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {testResults.map((result, index) => (
              <div
                key={index}
                style={{
                  padding: '1rem',
                  background: result.status === 'success' ? '#d1fae5' : '#fee2e2',
                  borderRadius: '8px',
                  borderLeft: `4px solid ${result.status === 'success' ? '#10b981' : '#ef4444'}`
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{result.test}</strong>
                  <span style={{ fontSize: '0.875rem', opacity: 0.7 }}>{result.time}</span>
                </div>
                <p style={{ marginTop: '0.5rem' }}>{result.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Instrucciones */}
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#fef3c7', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '1rem' }}>📝 Instrucciones</h3>
        <ol style={{ lineHeight: '1.8' }}>
          <li><strong>Probar Conexión Supabase:</strong> Verifica que la conexión a la base de datos funciona</li>
          <li><strong>Probar Registro:</strong> Crea un nuevo usuario con email aleatorio</li>
          <li><strong>Probar Login:</strong> Intenta iniciar sesión con test@example.com (debe existir primero)</li>
          <li><strong>Cerrar Sesión:</strong> Cierra la sesión actual</li>
        </ol>
        <div style={{ marginTop: '1rem', padding: '1rem', background: 'white', borderRadius: '4px' }}>
          <p><strong>⚠️ Nota:</strong> Para que el login funcione, primero debes:</p>
          <ol>
            <li>Ir a Supabase Dashboard → Authentication → Providers → Email</li>
            <li>Desactivar "Confirm email"</li>
            <li>Guardar cambios</li>
          </ol>
        </div>
      </div>

      {/* Enlaces Útiles */}
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#e0e7ff', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '1rem' }}>🔗 Enlaces Útiles</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li><a href="/auth/signup" style={{ color: '#3b82f6' }}>Página de Registro Real</a></li>
          <li><a href="/auth/signin" style={{ color: '#3b82f6' }}>Página de Login Real</a></li>
          <li><a href="/account" style={{ color: '#3b82f6' }}>Cuenta de Usuario</a></li>
          <li><a href="/test" style={{ color: '#3b82f6' }}>Prueba de Supabase (Productos)</a></li>
          <li>
            <a 
              href="https://supabase.com/dashboard/project/quwjzflxiadihglyaqtd" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: '#3b82f6' }}
            >
              Supabase Dashboard
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}
