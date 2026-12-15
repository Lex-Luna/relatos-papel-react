import { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'

// Segundo CUSTOM HOOK: acceso a la sesión desde cualquier componente.
//     const { user, isAuthenticated, login, logout } = useAuth()
// Igual que useCart: avisa con un error claro si se usa fuera de <AuthProvider>.
export default function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  }
  return context
}
