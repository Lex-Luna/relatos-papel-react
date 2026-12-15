import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

// "Guardián" de rutas. Se usa en el router como ruta padre de las vistas protegidas:
//   - Si hay sesión → <Outlet /> pinta la vista hija (checkout o perfil).
//   - Si no hay sesión → <Navigate> redirige a /login.
//     "replace" sustituye la entrada del historial: si el usuario pulsa "atrás"
//     no vuelve a la página protegida (que le volvería a echar al login).
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
