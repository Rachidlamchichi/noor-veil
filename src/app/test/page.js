'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'

const supabase = createClient()

export default function TestPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true)
        setError(null)

        // Fetch productos desde Supabase
        const { data, error: fetchError } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false })

        if (fetchError) {
          throw fetchError
        }

        setProducts(data || [])
      } catch (err) {
        console.error('Error fetching products:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <div style={{ padding: '2rem', fontFamily: 'monospace' }}>
      <h1 style={{ marginBottom: '2rem' }}>🧪 Página de Prueba - Supabase</h1>

      {/* Estado de carga */}
      {loading && (
        <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '8px' }}>
          ⏳ Cargando productos desde Supabase...
        </div>
      )}

      {/* Error */}
      {error && (
        <div style={{ padding: '1rem', background: '#fee2e2', borderRadius: '8px', marginBottom: '1rem' }}>
          <strong>❌ Error:</strong> {error}
          <br />
          <br />
          <strong>Posibles causas:</strong>
          <ul>
            <li>Las variables de entorno no están configuradas correctamente</li>
            <li>La tabla 'products' no existe en Supabase</li>
            <li>Las credenciales de Supabase son incorrectas</li>
          </ul>
        </div>
      )}

      {/* Productos */}
      {!loading && !error && (
        <>
          <div style={{ marginBottom: '1rem', padding: '1rem', background: '#d1fae5', borderRadius: '8px' }}>
            ✅ Conexión exitosa con Supabase
            <br />
            📦 Total de productos: <strong>{products.length}</strong>
          </div>

          <h2 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Productos (JSON):</h2>
          
          {products.length === 0 ? (
            <div style={{ padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
              ℹ️ No hay productos en la base de datos. La tabla está vacía.
            </div>
          ) : (
            <pre
              style={{
                background: '#1f2937',
                color: '#10b981',
                padding: '1rem',
                borderRadius: '8px',
                overflow: 'auto',
                maxHeight: '600px',
              }}
            >
              {JSON.stringify(products, null, 2)}
            </pre>
          )}

          {/* Información de estructura */}
          <div style={{ marginTop: '2rem', padding: '1rem', background: '#f3f4f6', borderRadius: '8px' }}>
            <h3>📋 Estructura esperada de la tabla 'products':</h3>
            <ul>
              <li>id (bigint, primary key)</li>
              <li>name (text)</li>
              <li>description (text)</li>
              <li>price (numeric)</li>
              <li>images (text[])</li>
              <li>category (text)</li>
              <li>stock (integer)</li>
              <li>is_active (boolean)</li>
              <li>created_at (timestamp)</li>
            </ul>
          </div>
        </>
      )}
    </div>
  )
}
