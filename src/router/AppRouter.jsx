import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import Landing from '../pages/Landing/Landing'
import Login from '../pages/Login/Login'
import Home from '../pages/Home/Home'
import BookPage from '../pages/BookPage/BookPage'
import Checkout from '../pages/Checkout/Checkout'
import Profile from '../pages/Profile/Profile'
import NotFound from '../pages/NotFound/NotFound'

// Mapa de la aplicación: qué vista se pinta en cada URL.
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas sin Header */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Rutas con Header: todas cuelgan del Layout */}
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/book/:id" element={<BookPage />} />
          {/* En el Paso 5 estas dos irán envueltas en una ruta protegida */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Cualquier otra URL */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
