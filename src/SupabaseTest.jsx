
import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

export default function SupabaseTest() {
  const [status, setStatus] = useState('Testing connection...')

  useEffect(() => {
    async function testConnection() {
      const { error } = await supabase.auth.getSession()

      if (error) {
        setStatus('Connection error: ' + error.message)
      } else {
        setStatus('Supabase connected successfully!')
      }
    }

    testConnection()
  }, [])

  return <h2>{status}</h2>
}
