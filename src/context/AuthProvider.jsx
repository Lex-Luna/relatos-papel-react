import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import users from '../data/users'

const STORAGE_KEY = 'relatos-papel-session'

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

// Guarda la sesión y la reparte a toda la app (igual que CartProvider con el carrito).
export function AuthProvider({ children }) {
  // null = nadie ha iniciado sesión. Se recupera de localStorage para no perder
  // la sesión al recargar la página.
  const [user, setUser] = useState(loadSession)

  // Sincroniza la sesión con localStorage cada vez que cambia.
  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  // Simula la llamada al servidor de login: busca un usuario con ese email y contraseña.
  // Devuelve true/false para que la vista de Login sepa si mostrar un error.
  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    )
    if (!found) return false
    // Guardamos una COPIA del usuario sin la contraseña: no hace falta tenerla en memoria.
    // (Copia con { ...found } para no modificar el array original de users.)
    const safeUser = { ...found }
    delete safeUser.password
    setUser(safeUser)
    return true
  }

  const logout = () => setUser(null)

  const value = { user, isAuthenticated: user !== null, login, logout }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
