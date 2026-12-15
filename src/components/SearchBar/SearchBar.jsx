// Buscador "controlado": el texto vive en el estado del PADRE (Home),
// aquí solo lo mostramos (value) y avisamos cuando cambia (onChange).
// Así Home tiene el texto a mano para filtrar la lista.
export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        className="search-bar__input"
        placeholder="Buscar por título…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar libros por título"
      />
    </div>
  )
}
