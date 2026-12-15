import useAuth from '../../hooks/useAuth'

// Vista de perfil (PROTEGIDA: solo se llega aquí con sesión, lo controla ProtectedRoute).
// Paso 6: datos del usuario. En el Paso 7 se añaden los últimos 5 pedidos.
export default function Profile() {
  const { user } = useAuth()

  // Iniciales para el avatar: "Lucía Fernández Ortega" → "LF".
  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <section className="profile">
      <div className="profile__header">
        <span className="profile__avatar" style={{ backgroundColor: user.avatarColor }}>
          {initials}
        </span>
        <h2>{user.name}</h2>
      </div>

      <dl className="profile__data">
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Teléfono</dt>
        <dd>{user.phone}</dd>
        <dt>Dirección de envío</dt>
        <dd>{user.address}</dd>
        <dt>Cliente desde</dt>
        <dd>{new Date(user.memberSince).toLocaleDateString('es-ES', { dateStyle: 'long' })}</dd>
        <dt>Género favorito</dt>
        <dd>{user.favoriteGenre}</dd>
      </dl>

      <h3>Últimos pedidos</h3>
      <p>Próximamente (Paso 7).</p>
    </section>
  )
}
