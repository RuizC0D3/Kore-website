import { createClient } from '@supabase/supabase-js'

// Configuración de Supabase - Usando variables de entorno de Vite
const supabaseUrl = 'https://cotxmrxczajlwaalkkao.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Validar que las credenciales estén configuradas
if (!supabaseUrl || !supabaseKey) {
  console.warn('⚠️  Advertencia: Las credenciales de Supabase no están configuradas')
  console.warn('   Por favor edita el archivo .env y agrega tus credenciales')
  console.warn('   URL:', supabaseUrl)
  console.warn('   Key:', supabaseKey)
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
  },
})
