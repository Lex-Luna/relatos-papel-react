// Catálogo de prueba (mock) de Relatos de Papel.
// GENERADO CON IA (requisito del enunciado). Prompt y métricas en docs/registro-ia.md.
// No hay backend: estos datos hacen de "base de datos" de la tienda.
//
// Cada libro lleva un "color" para pintar su portada con CSS (componente BookCover),
// así no dependemos de imágenes externas que puedan romperse.

const books = [
  {
    id: '1',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    year: 1967,
    genre: 'Realismo mágico',
    pages: 471,
    price: 19.9,
    color: '#b5651d',
    synopsis:
      'La saga de la familia Buendía a lo largo de siete generaciones en el pueblo de Macondo, entre prodigios, guerras y soledades heredadas.',
  },
  {
    id: '2',
    title: 'Don Quijote de la Mancha',
    author: 'Miguel de Cervantes',
    year: 1605,
    genre: 'Clásico',
    pages: 1376,
    price: 24.5,
    color: '#7a2e2e',
    synopsis:
      'Un hidalgo enloquecido por los libros de caballerías sale a deshacer entuertos acompañado de su fiel escudero Sancho Panza.',
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    year: 1949,
    genre: 'Distopía',
    pages: 352,
    price: 12.5,
    color: '#2f3e46',
    synopsis:
      'Winston Smith trabaja reescribiendo la historia para el Partido mientras el Gran Hermano lo vigila todo. Hasta que se atreve a pensar por sí mismo.',
  },
  {
    id: '4',
    title: 'La sombra del viento',
    author: 'Carlos Ruiz Zafón',
    year: 2001,
    genre: 'Misterio',
    pages: 576,
    price: 18.95,
    color: '#3d405b',
    synopsis:
      'En la Barcelona de posguerra, el joven Daniel descubre en el Cementerio de los Libros Olvidados una novela cuyo autor parece haber sido borrado del mundo.',
  },
  {
    id: '5',
    title: 'Rayuela',
    author: 'Julio Cortázar',
    year: 1963,
    genre: 'Novela experimental',
    pages: 736,
    price: 16.0,
    color: '#5f7a61',
    synopsis:
      'Una novela que se puede leer en varios órdenes: la historia de Oliveira y la Maga entre París y Buenos Aires.',
  },
  {
    id: '6',
    title: 'El nombre del viento',
    author: 'Patrick Rothfuss',
    year: 2007,
    genre: 'Fantasía',
    pages: 880,
    price: 22.9,
    color: '#8c5e2a',
    synopsis:
      'Kvothe, ahora un humilde posadero, cuenta la verdadera historia de cómo se convirtió en la leyenda más temida de su tiempo.',
  },
  {
    id: '7',
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    year: 1944,
    genre: 'Relatos',
    pages: 224,
    price: 11.5,
    color: '#6d597a',
    synopsis:
      'Bibliotecas infinitas, laberintos y espejos: una colección de relatos que juegan con el tiempo, la identidad y la propia literatura.',
  },
  {
    id: '8',
    title: 'Orgullo y prejuicio',
    author: 'Jane Austen',
    year: 1813,
    genre: 'Romance',
    pages: 432,
    price: 9.95,
    color: '#b56576',
    synopsis:
      'Elizabeth Bennet y el señor Darcy chocan una y otra vez por sus primeras impresiones en la Inglaterra rural de principios del siglo XIX.',
  },
  {
    id: '9',
    title: 'Dune',
    author: 'Frank Herbert',
    year: 1965,
    genre: 'Ciencia ficción',
    pages: 784,
    price: 21.0,
    color: '#c9a227',
    synopsis:
      'En el planeta desierto Arrakis, fuente de la especia más valiosa del universo, el joven Paul Atreides se enfrenta a su destino.',
  },
  {
    id: '10',
    title: 'La casa de los espíritus',
    author: 'Isabel Allende',
    year: 1982,
    genre: 'Realismo mágico',
    pages: 512,
    price: 17.5,
    color: '#355070',
    synopsis:
      'Cuatro generaciones de la familia Trueba atraviesan amores, fantasmas y convulsiones políticas en un país sudamericano.',
  },
  {
    id: '11',
    title: 'El principito',
    author: 'Antoine de Saint-Exupéry',
    year: 1943,
    genre: 'Fábula',
    pages: 96,
    price: 8.5,
    color: '#e09f3e',
    synopsis:
      'Un aviador perdido en el desierto conoce a un pequeño príncipe llegado de otro planeta que le enseña a mirar con el corazón.',
  },
  {
    id: '12',
    title: 'Crimen y castigo',
    author: 'Fiódor Dostoyevski',
    year: 1866,
    genre: 'Clásico',
    pages: 672,
    price: 14.95,
    color: '#540b0e',
    synopsis:
      'Raskólnikov, un estudiante pobre de San Petersburgo, comete un asesinato convencido de estar por encima de la moral. Después llega la culpa.',
  },
]

export default books
