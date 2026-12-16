const BASE = "https://rickandmortyapi.com/api";

const EMPTY = { info: { count: 0, pages: 0, next: null, prev: null }, results: [] };

export async function fetchList(resource, params = {}, signal) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v) qs.set(k, v);
  });

  let res;
  try {
    res = await fetch(`${BASE}/${resource}?${qs}`, { signal });
  } catch (e) {
    if (e.name === "AbortError") throw e;
    throw new Error("Não foi possível conectar à API. Verifique sua conexão com a internet.");
  }

  // A API responde 404 quando o filtro não encontra nada.
  if (res.status === 404) return EMPTY;
  if (!res.ok) throw new Error(`A API respondeu com erro (HTTP ${res.status}).`);

  try {
    return await res.json();
  } catch {
    throw new Error("A resposta da API veio em um formato inválido.");
  }
}
