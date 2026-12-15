import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import users from '../../data/users'

// Vista de inicio de sesión. Sin registro: los usuarios ya existen (data/users.js).
// Requisito: al iniciar sesión correctamente → redirigir a la vista de PERFIL.
export default function Login() {
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  // Formulario CONTROLADO: cada campo vive en un useState.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Si ya hay sesión, no tiene sentido mostrar el login.
  if (isAuthenticated) {
    return <Navigate to="/profile" replace />
  }

  const handleSubmit = (e) => {
    // Sin esto, el navegador recargaría la página al enviar el formulario
    // (comportamiento por defecto de HTML) y perderíamos el estado de React.
    e.preventDefault()

    if (login(email, password)) {
      navigate('/profile', { replace: true })
    } else {
      setError('Email o contraseña incorrectos.')
    }
  }

  // Rellena el formulario con un usuario de prueba (para la demo y para el profesor).
  const fillDemo = (user) => {
    setEmail(user.email)
    setPassword(user.password)
    setError('')
  }

  return (
    <main className="login">
      <Link to="/" className="login__brand">Relatos de Papel</Link>
      <h2>Iniciar sesión</h2>

      <form className="login__form" onSubmit={handleSubmit} noValidate>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className="login__error" role="alert">{error}</p>}

        <button type="submit" disabled={!email || !password}>
          Entrar
        </button>
      </form>

      <section className="login__demo">
        <p>Usuarios de prueba (no hay registro):</p>
        <ul>
          {users.map((u) => (
            <li key={u.id}>
              <button type="button" onClick={() => fillDemo(u)}>
                {u.email} / {u.password}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <Link to="/home">← Seguir sin iniciar sesión</Link>
    </main>
  )
}
