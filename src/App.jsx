import AppRouter from './router/AppRouter'

// Componente raíz. En el Paso 5 envolveremos el router con los contextos
// (sesión y carrito) para que todas las vistas puedan leerlos con useContext.
export default function App() {
  return <AppRouter />
}
