export default function Pagination({ info, page, onChange }) {
  if (!info || !info.pages) return null;
  return (
    <nav className="pagination" aria-label="Paginação">
      <button onClick={() => onChange(page - 1)} disabled={!info.prev}>
        Anterior
      </button>
      <span>
        Página {page} de {info.pages} · {info.count} resultados
      </span>
      <button onClick={() => onChange(page + 1)} disabled={!info.next}>
        Próxima
      </button>
    </nav>
  );
}
