// supabase.js
// Cliente de Supabase (createClient) usando VITE_SUPABASE_URL y VITE_SUPABASE_KEY del .env.
// Se conecta con: todos los services/ (productoService, clienteService, empresaService y authService).

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase