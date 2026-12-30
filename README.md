# Portfolio React

Portfólio pessoal de Denner Aladim, desenvolvido com React e TypeScript, com foco em componentização, rotas e responsividade. Os projetos exibidos vêm da [portfolio-api](https://github.com/denneraladim/portfolio-api), consumida com Axios, e o formulário de contato abre a conversa no WhatsApp.

🔗 Projeto online: https://portfolio-frontend-topaz-pi.vercel.app/

![Página de projetos do portfólio, com o card da Agência Turismo](docs/portfolio.png)

## Tecnologias

Cada item leva à documentação oficial.

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite 6](https://vite.dev/)
- [React Router DOM 7](https://reactrouter.com/)
- [Axios](https://axios-http.com/ptbr/docs/intro) (requisição à API)
- [React Hook Form](https://react-hook-form.com/) (formulário de contato), com [Yup](https://github.com/jquense/yup) na validação
- [Sass](https://sass-lang.com/documentation/) (CSS Modules)
- [React Icons](https://react-icons.github.io/react-icons/)
- [ESLint](https://eslint.org/docs/latest/)
- [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/docs/react-testing-library/intro/) (testes unitários)

A fonte é a [Inter](https://fonts.google.com/specimen/Inter), do Google Fonts.

## Funcionalidades

- **Home**: apresentação, com os botões "Ver projetos" e "Sobre mim"
- **Sobre**: foto, texto de apresentação e as tecnologias, com ícone e nome, divididas em grupos de front-end (HTML, CSS, Sass, JavaScript, TypeScript e React), de back-end (Node.js e Express) e de banco de dados e ORM (PostgreSQL e Prisma)
- **Projetos**: um card para cada projeto, com imagem, título, descrição e os botões "Ver projeto" e de código no GitHub (front-end e, quando houver, back-end), que abrem em uma nova aba
- **Contatos**: formulário com nome e mensagem que abre a conversa no WhatsApp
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

## Validação do formulário

O formulário de contato usa o [React Hook Form](https://react-hook-form.com/) com validação em [Yup](https://github.com/jquense/yup). Os dois campos são obrigatórios, e um campo preenchido só com espaços é recusado. As regras estão no esquema em [src/Pages/Contatos/index.tsx](src/Pages/Contatos/index.tsx).

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) 20 ou mais novo.

```bash
git clone https://github.com/denneraladim/portfolio-frontend.git
cd portfolio-frontend
npm install
npm run dev
```

A aplicação abre em http://localhost:5173/.

### Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e reinicie o `npm run dev` depois de alterá-lo:

```
VITE_API_URL=http://localhost:3000
VITE_NUMERO_WHATSAPP=5511999999999
```

| Variável | Para que serve |
| --- | --- |
| `VITE_API_URL` | Endereço da API usado pelo proxy no seu computador. É opcional: o padrão é `http://localhost:3000` |
| `VITE_NUMERO_WHATSAPP` | Número que recebe a mensagem do formulário de contato, só com dígitos, começando pelo código do país. No site publicado, é definido nas variáveis de ambiente da Vercel |

## API

A página de Projetos busca os dados na [portfolio-api](https://github.com/denneraladim/portfolio-api) com o Axios, sempre por `/api`, no mesmo endereço do site. A configuração está em [src/services/api.ts](src/services/api.ts).

| Ambiente | Quem repassa `/api` | Para onde vai |
| --- | --- | --- |
| No seu computador | proxy do Vite, em [vite.config.ts](vite.config.ts) | `VITE_API_URL` ou `http://localhost:3000` |
| No site publicado | Vercel, pela rota em [vercel.json](vercel.json) | `https://portfolio-api-kw1f.onrender.com` |

Para ver os projetos no seu computador, deixe a API rodando ou aponte `VITE_API_URL` para a API publicada.

Enquanto a resposta não chega, a página mostra "Carregando projetos..."; se a requisição falhar ou passar de 90 segundos, mostra um aviso de erro.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com ESLint |
| `npm test` | Roda os testes e observa as alterações |

## Testes unitários

Os testes usam [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/docs/react-testing-library/intro/), com o [jsdom](https://github.com/jsdom/jsdom) simulando o navegador.

```bash
npm test            # fica observando e roda de novo a cada alteração
npm test -- --run   # roda uma vez só
```

| Teste | O que verifica |
| --- | --- |
| [Contatos.test.tsx](src/Pages/Contatos/Contatos.test.tsx) | O link do WhatsApp montado com o nome e a mensagem, e o bloqueio de envio com os campos vazios ou só com espaços, com os avisos na tela |
| [Header.test.tsx](src/Components/Header/Header.test.tsx) | Os links do menu, e o menu abrindo no botão e fechando ao clicar em um link |
| [Projetos.test.tsx](src/Pages/Projetos/Projetos.test.tsx) | Os projetos vindos da API, e o aviso quando ela falha |
| [Card.test.tsx](src/Components/Card/Card.test.tsx) | Os links e a imagem, em projetos com e sem back-end |

Cada arquivo de teste fica ao lado do componente, com o nome terminado em `.test.tsx`. A configuração está em [vite.config.ts](vite.config.ts) e em [src/test/setup.ts](src/test/setup.ts).

## Estrutura do projeto

```text
src/
├── Components/   componentes reutilizáveis (Header, Footer, Container e Card)
├── Pages/        uma pasta por página, mais o PageBase (layout comum)
├── services/     configuração do Axios
├── data/         tipo dos projetos e número do WhatsApp
├── styles/       cores em _colors.scss
├── test/         configuração dos testes
├── App.tsx       componente raiz
├── routes.tsx    rotas
├── main.tsx      ponto de entrada
└── index.scss    estilos globais
```

## Como adicionar um projeto

Os projetos vêm da [portfolio-api](https://github.com/denneraladim/portfolio-api), então cadastre o item lá, com `id`, `titulo`, `descricao`, `url` (site publicado) e `url_github` (código). O card é criado automaticamente.

Dois campos são opcionais:

- `imagem`: captura de tela do projeto, salva em `public/projetos/` e informada como `/projetos/nome-do-arquivo.png`. Sem ela, o card mostra o título no lugar.
- `url_github_backend`: repositório do back-end. Com ele, o card exibe os botões "Front-end" e "Back-end" no lugar de "Código".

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

O Header, o Footer e todas as páginas seguem o **mobile first**: o estilo base é o do celular e `@media (min-width)` ajusta as telas maiores.

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui minha foto, meu nome, meus textos pessoais nem a logo.

A ilustração `developer_blue.svg` é do [unDraw](https://undraw.co/license) e não está coberta pela licença MIT deste projeto.
