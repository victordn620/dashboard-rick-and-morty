import { useState } from "react";
import { useDebounce, useList } from "../hooks";
import Pagination from "../components/Pagination.jsx";
import { Loading, ErrorBox, Empty } from "../components/Feedback.jsx";

function parseCode(code) {
  const m = /^S(\d+)E(\d+)$/i.exec(code || "");
  return m ? { season: Number(m[1]), number: Number(m[2]) } : null;
}

const initial = { name: "", episode: "" };

export default function Episodes() {
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const debounced = useDebounce(filters);
  const { loading, error, data, retry } = useList("episode", debounced, page);

  const update = (field) => (e) => {
    setFilters({ ...filters, [field]: e.target.value });
    setPage(1);
  };

  return (
    <section>
      <h2>Episódios</h2>
      <div className="filters">
        <label>
          Nome
          <input value={filters.name} onChange={update("name")} placeholder="Ex.: Pilot" />
        </label>
        <label>
          Código
          <input value={filters.episode} onChange={update("episode")} placeholder="Ex.: S01 ou S01E01" />
        </label>
        <button className="ghost" onClick={() => { setFilters(initial); setPage(1); }}>
          Limpar filtros
        </button>
      </div>

      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={retry} />}
      {!loading && !error && data && data.results.length === 0 && (
        <Empty text="Nenhum episódio encontrado. Altere ou limpe os filtros." />
      )}
      {!loading && !error && data && data.results.length > 0 && (
        <>
          <ul className="grid episodes">
            {data.results.map((ep) => {
              const parsed = parseCode(ep.episode);
              return (
                <li key={ep.id} className="card episode">
                  <span className="code">{ep.episode}</span>
                  <h3>{ep.name}</h3>
                  {parsed && (
                    <p>
                      Temporada {parsed.season}, episódio {parsed.number}
                    </p>
                  )}
                  <p>Exibido em {ep.air_date}</p>
                  <p className="muted">{ep.characters.length} personagens</p>
                </li>
              );
            })}
          </ul>
          <Pagination info={data.info} page={page} onChange={setPage} />
        </>
      )}
    </section>
  );
}
