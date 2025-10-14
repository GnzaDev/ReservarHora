// Archivo de ejemplo para variables de entorno
// Copia este archivo a .env.local y configura tus credenciales de Supabase

export const ENV_EXAMPLE = {
  // URL de tu proyecto Supabase
  VITE_SUPABASE_URL: 'https://nreleoulwcyuigxeeqre.supabase.co',
  
  // Clave anónima de tu proyecto Supabase
  VITE_SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yZWxlb3Vsd2N5dWlneGVlcXJlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5MTczNjEsImV4cCI6MjA3MTQ5MzM2MX0.iZg6UKGN_gLy6wMNDjriW1XBJWjTFLW4-4GFkWYNncA'
}

// Para usar, crea un archivo .env.local en la raíz del proyecto con:
// VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
// VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
