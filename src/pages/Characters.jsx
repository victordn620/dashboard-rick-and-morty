import { useState } from "react";
import { useDebounce, useList } from "../hooks";
import Pagination from "../components/Pagination.jsx";
import { Loading, ErrorBox, Empty } from "../components/Feedback.jsx";

const STATUS = { Alive: "Vivo", Dead: "Morto", unknown: "Desconhecido" };
const GENDER = { Female: "Feminino", Male: "Masculino", Genderless: "Sem gênero", unknown: "Desconhecido" };
const SPECIES = { Human: "Humano", Alien: "Alienígena", Robot: "Robô", Animal: "Animal", Humanoid: "Humanoide", Disease: "Doença", Cronenberg: "Cronenberg", Poopybutthole: "Poopybutthole", "Mythological Creature": "Criatura mitológica", unknown: "Desconhecida" };

const initial = { name: "", status: "", species: "", gender: "" };

export default function Characters() {
  const [filters, setFilters] = useState(initial);
  const [page, setPage] = useState(1);
  const debounced = useDebounce(filters);
  const { loading, error, data, retry } = useList("character", debounced, page);

  const update = (field) => (e) => {
    setFilters({ ...filters, [field]: e.target.value });
    setPage(1);
  };

  return (
    <section>
      <h2>Personagens</h2>
      <div className="filters">
        <label>
          Nome
          <input value={filters.name} onChange={update("name")} placeholder="Ex.: Rick" />
        </label>
        <label>
          Status
          <select value={filters.status} onChange={update("status")}>
            <option value="">Todos</option>
            <option value="alive">Vivo</option>
            <option value="dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
        <label>
          Espécie
          <input value={filters.species} onChange={update("species")} placeholder="Ex.: Human" />
        </label>
        <label>
          Gênero
          <select value={filters.gender} onChange={update("gender")}>
            <option value="">Todos</option>
            <option value="female">Feminino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sem gênero</option>
            <option value="unknown">Desconhecido</option>
          </select>
        </label>
        <button className="ghost" onClick={() => { setFilters(initial); setPage(1); }}>
          Limpar filtros
        </button>
      </div>

      {loading && <Loading />}
      {error && <ErrorBox message={error} onRetry={retry} />}
      {!loading && !error && data && data.results.length === 0 && (
        <Empty text="Nenhum personagem encontrado. Altere ou limpe os filtros." />
      )}
      {!loading && !error && data && data.results.length > 0 && (
        <>
          <ul className="grid">
            {data.results.map((c) => (
              <li key={c.id} className="card character">
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="body">
                  <h3>{c.name}</h3>
                  <p className={`status ${c.status.toLowerCase()}`}>
                    {STATUS[c.status] || c.status} · {SPECIES[c.species] || c.species}
                  </p>
                  <dl>
                    <dt>Gênero</dt>
                    <dd>{GENDER[c.gender] || c.gender}</dd>
                    <dt>Origem</dt>
                    <dd>{c.origin?.name || "Desconhecida"}</dd>
                    <dt>Localização</dt>
                    <dd>{c.location?.name || "Desconhecida"}</dd>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
          <Pagination info={data.info} page={page} onChange={setPage} />
        </>
      )}
    </section>
  );
}
