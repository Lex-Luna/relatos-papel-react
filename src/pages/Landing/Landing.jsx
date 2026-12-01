import { Link } from 'react-router-dom'

// Landing — página de bienvenida (sin Header).
// En el Paso 4 redirigirá sola a /home tras unos segundos con un custom hook (useRedirect).
export default function Landing() {
  return (
    <main>
      <h1>Relatos de Papel</h1>
      <p>Tu librería online</p>
      <Link to="/home">Entrar a la tienda</Link>
    </main>
  )
}
