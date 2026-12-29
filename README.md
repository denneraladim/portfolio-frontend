# Portfolio React

Portfólio pessoal de Denner Aladim, desenvolvido com React e TypeScript, com foco em componentização, rotas e responsividade.

🔗 Projeto online: https://portfolio-frontend-topaz-pi.vercel.app/

## Tecnologias

Cada item leva à documentação oficial.

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite 6](https://vite.dev/)
- [React Router DOM 7](https://reactrouter.com/)
- [Sass](https://sass-lang.com/documentation/) (CSS Modules)
- [React Icons](https://react-icons.github.io/react-icons/)
- [ESLint](https://eslint.org/docs/latest/)

A fonte é a [Fira Code](https://fonts.google.com/specimen/Fira+Code), do Google Fonts.

## Funcionalidades

- **Home**: apresentação, com o botão "Saiba mais" para a página Sobre
- **Sobre**: foto, texto de apresentação e as tecnologias, com ícone e nome, divididas em grupos de front-end (HTML, CSS, JavaScript, TypeScript e React), de back-end (Node.js e Express), de banco de dados (PostgreSQL, Prisma e Neon) e de hospedagem (Render e Vercel)
- **Projetos**: um card para cada projeto, com título, descrição e os botões "Codigo" e "Ver Projeto", que abrem em uma nova aba
- **Contatos**: links para o GitHub e o LinkedIn
- **Página 404** para endereços inexistentes
- **Menu sanduíche** em telas menores, com o estado controlado por `useState`
- **Rodapé** com o ano atualizado automaticamente

## Rotas

| Endereço | Página |
| --- | --- |
| `/` | Home |
| `/sobre` | Sobre |
| `/projetos` | Projetos |
| `/contatos` | Contatos |
| endereço inexistente | Página 404 |

Todas as páginas ficam dentro da `PageBase` (Header, Container e Footer) como rotas aninhadas. A lista está em [src/routes.tsx](src/routes.tsx).

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) 20 ou mais novo.

```bash
git clone https://github.com/denneraladim/portfolio-frontend.git
cd portfolio-frontend
npm install
npm run dev
```

A aplicação abre em http://localhost:5173/.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com ESLint |

## Estrutura do projeto

```text
src/
├── Components/   componentes reutilizáveis (Header, Footer, Container e Card)
├── Pages/        uma pasta por página, mais o PageBase (layout comum)
├── data/         lista dos projetos exibidos nos cards
├── styles/       cores em _colors.scss
├── App.tsx       componente raiz
├── routes.tsx    rotas
├── main.tsx      ponto de entrada
└── index.scss    estilos globais
```

## Como adicionar um projeto

Inclua um item em [src/data/projetos.ts](src/data/projetos.ts) com `id`, `titulo`, `descricao`, `url` (site publicado) e `url_github` (código). O card é criado automaticamente.

## Cores

As cores ficam em [src/styles/_colors.scss](src/styles/_colors.scss). Para usar em um módulo, importe o arquivo com o caminho relativo até ele:

```scss
@use '../../styles/colors';

.titulo {
    color: colors.$red;
}
```

## Responsividade

O layout usa media queries para se adaptar a celulares e telas maiores.

O Header, o Footer e as páginas Home, Sobre e Projetos seguem o **mobile first**: o estilo base é o do celular e `@media (min-width)` ajusta as telas maiores. As páginas Contatos e 404 ainda partem do computador, com `@media (max-width)`.

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui minha foto, meu nome, meus textos pessoais nem a logo.

A ilustração `developer_blue.svg` é do [unDraw](https://undraw.co/license) e não está coberta pela licença MIT deste projeto.
