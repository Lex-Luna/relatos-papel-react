// Usuarios de prueba (mock). GENERADO CON IA. Prompt y métricas en docs/registro-ia.md.
// El enunciado no contempla registro: "asumiremos que los usuarios ya existen".
//
// Datos ficticios: dominio example.com (reservado para ejemplos, RFC 2606) y teléfonos 600 000 00X.
//
// ⚠️ Solo para la demo: en una aplicación real las contraseñas NUNCA estarían en el
// front-end. Aquí no hay back-end, así que el "servidor" es este archivo.

const users = [
  {
    id: 'u1',
    name: 'Lucía Fernández Ortega',
    email: 'lucia@example.com',
    password: 'lucia123',
    phone: '+34 600 000 001',
    address: 'Calle Mayor 14, 3.º B, 28013 Madrid',
    memberSince: '2023-03-12',
    favoriteGenre: 'Realismo mágico',
    avatarColor: '#b56576',
  },
  {
    id: 'u2',
    name: 'Javier Morales Ruiz',
    email: 'javier@example.com',
    password: 'javier123',
    phone: '+34 600 000 002',
    address: 'Avenida de la Libertad 7, 20004 Donostia',
    memberSince: '2024-09-01',
    favoriteGenre: 'Ciencia ficción',
    avatarColor: '#355070',
  },
  {
    id: 'u3',
    name: 'Marta Gil Navarro',
    email: 'marta@example.com',
    password: 'marta123',
    phone: '+34 600 000 003',
    address: 'Plaza del Pilar 2, 1.º A, 50003 Zaragoza',
    memberSince: '2025-01-20',
    favoriteGenre: 'Misterio',
    avatarColor: '#5f7a61',
  },
]

export default users
