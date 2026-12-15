import { createContext } from 'react'

// Contexto de sesión: quién ha iniciado sesión (o null si nadie).
// Mismo patrón que CartContext: el contexto aquí, el componente Provider en AuthProvider.jsx.
export const AuthContext = createContext(null)
