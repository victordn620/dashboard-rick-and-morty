# Rick and Morty Dashboard

**Aluno:** Victor Daniel Bezerra Da Silva
**Matrícula:** 01821043

## Descrição e objetivo

Aplicação frontend que consome a [Rick and Morty API](https://rickandmortyapi.com/) e exibe duas telas:

- **Personagens:** listagem com imagem, nome, status, espécie, gênero, origem e localização atual; filtros por nome, status, espécie e gênero; paginação.
- **Episódios:** listagem com nome, código (ex.: S01E01), temporada, número do episódio e data de exibição; filtros por nome e código; paginação.

Ambas as telas tratam carregamento, ausência de resultados e falhas de comunicação (com botão "Tentar novamente").

## Tecnologias e versões

- React 18.3.1 (JavaScript)
- Vite 5.4.11 e @vitejs/plugin-react 4.3.4
- Node.js 18 ou superior (testado com Node 20) e npm 9 ou superior

## Sistemas operacionais compatíveis

Windows 10/11, macOS e Linux.

## Requisitos de ambiente

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 18+ (já inclui o npm)
- **Conexão com a internet** (obrigatória para consultar a Rick and Morty API e carregar as fontes do Google Fonts)

## Passo a passo para executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/victordn620/dashboard-rick-and-morty
   ```
2. Entre na pasta do projeto:
   ```bash
   cd dashboardRickAndMorty
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie a aplicação:
   ```bash
   npm run dev
   ```
5. Abra no navegador: **http://localhost:5173**

Para encerrar, pressione `Ctrl + C` no terminal. A porta 5173 precisa estar livre.

### Build de produção (opcional)

```bash
npm run build
npm run preview
```

## API utilizada

- Site e documentação: https://rickandmortyapi.com/documentation
- Personagens: `https://rickandmortyapi.com/api/character` (parâmetros `page`, `name`, `status`, `species`, `gender`)
- Episódios: `https://rickandmortyapi.com/api/episode` (parâmetros `page`, `name`, `episode`)

Todos os dados são obtidos em tempo de execução; não há dados fixos ou simulados e não existe backend próprio.

## Licença

MIT. Veja o arquivo [LICENSE](./LICENSE).
