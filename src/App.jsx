import { useState } from "react";
import Characters from "./pages/Characters.jsx";
import Episodes from "./pages/Episodes.jsx";

export default function App() {
  const [tab, setTab] = useState("characters");
  return (
    <>
      <header className="top">
        <h1>Rick and Morty Dashboard</h1>
        <nav aria-label="Navegação principal">
          <button className={tab === "characters" ? "active" : ""} onClick={() => setTab("characters")}>
            Personagens
          </button>
          <button className={tab === "episodes" ? "active" : ""} onClick={() => setTab("episodes")}>
            Episódios
          </button>
        </nav>
      </header>
      <main>{tab === "characters" ? <Characters /> : <Episodes />}</main>
      <footer>Dados da Rick and Morty API · rickandmortyapi.com</footer>
    </>
  );
}
