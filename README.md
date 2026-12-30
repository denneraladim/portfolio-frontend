# Portfolio React

Portfólio pessoal de Denner Aladim, desenvolvido com React e TypeScript, com foco em componentização, rotas e responsividade. Os projetos exibidos vêm da portfolio-api, consumida com fetch, e o formulário de contato abre a conversa no WhatsApp.

🔗 Projeto online: https://portfolio-frontend-topaz-pi.vercel.app/

> ⏳ A API roda no plano gratuito do Render e dorme quando fica sem uso. Enquanto ela acorda, a página de Projetos mostra "Carregando projetos...".

![Página de projetos do portfólio, com o card da Agência Turismo](docs/portfolio.png)

## Tecnologias

Cada item leva à documentação oficial.

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite 6](https://vite.dev/)
- [React Router DOM 7](https://reactrouter.com/)
- [Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API) (requisição à API)
- [React Hook Form](https://react-hook-form.com/) (formulário de contato e validação)
- [Sass](https://sass-lang.com/documentation/) (CSS Modules)
- [React Icons](https://react-icons.github.io/react-icons/)
- [ESLint](https://eslint.org/docs/latest/)
- [Vitest](https://vitest.dev/) e [Testing Library](https://testing-library.com/docs/react-testing-library/intro/) (testes unitários)
- [Cucumber](https://cucumber.io/docs/) (cenários de teste em português)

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

O formulário de contato usa o [React Hook Form](https://react-hook-form.com/) com a validação da própria biblioteca. Os dois campos são obrigatórios, e um campo preenchido só com espaços é recusado. As regras estão em [src/Pages/Contatos/index.tsx](src/Pages/Contatos/index.tsx).

## API

A página de Projetos busca os dados na portfolio-api com `fetch`, sempre por `/api`, no mesmo endereço do site. A requisição está em [src/Pages/Projetos/index.tsx](src/Pages/Projetos/index.tsx).

| Ambiente | Quem repassa `/api` | Para onde vai |
| --- | --- | --- |
| No seu computador | proxy do Vite, em [vite.config.ts](vite.config.ts) | `VITE_API_URL` ou o endereço local da API |
| No site publicado | Vercel, pela rota em [vercel.json](vercel.json) | API publicada no Render |

Para ver os projetos no seu computador, deixe a API rodando ou aponte `VITE_API_URL` para a API publicada.

Enquanto a resposta não chega, a página mostra "Carregando projetos..."; se a requisição falhar ou passar de 90 segundos, mostra um aviso de erro.

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) 20.19+ ou 22.12+.

```bash
git clone https://github.com/denneraladim/portfolio-frontend.git
cd portfolio-frontend
npm install
npm run dev
```

O endereço da aplicação aparece no terminal.

### Arquivo `.env`

Crie o arquivo `.env` na raiz do projeto, como no exemplo abaixo, e reinicie o `npm run dev` depois de alterá-lo. Ele não vai para o GitHub.

```env
VITE_NUMERO_WHATSAPP= # seu número, só com dígitos: código do país + DDD + número
```

| Variável | Para que serve |
| --- | --- |
| `VITE_API_URL` | Endereço da API usado pelo proxy no seu computador. É opcional: sem ela, o proxy usa o endereço local da API. Não é usada na Vercel, onde o [vercel.json](vercel.json) encaminha o `/api` |
| `VITE_NUMERO_WHATSAPP` | Número que recebe a mensagem do formulário de contato, só com dígitos, começando pelo código do país. No site publicado, é definido nas variáveis de ambiente da Vercel |

## Hospedagem

- **Site:** [Vercel](https://vercel.com/docs), que publica automaticamente a cada push no `main`. O [vercel.json](vercel.json) faz as páginas internas abrirem direto pelo endereço
- **API:** [Render](https://render.com/docs), no plano gratuito
- O [vercel.json](vercel.json) também repassa `/api` para a API no Render
- Quando uma mudança envolve os dois projetos, publique a API antes do site

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Verifica os tipos e gera a versão de produção |
| `npm run preview` | Serve a versão de produção localmente |
| `npm run lint` | Analisa o código com ESLint |
| `npm test` | Roda os testes e observa as alterações |
| `npm run test:cucumber` | Roda os cenários do Cucumber |

## Estrutura do projeto

```text
src/
├── Components/   componentes reutilizáveis (Header, Footer, Container e Card)
├── Pages/        uma pasta por página, mais o PageBase (layout comum)
├── data/         tipo dos projetos e número do WhatsApp
├── styles/       cores em _colors.scss
├── test/         configuração dos testes
├── App.tsx       componente raiz
├── routes.tsx    rotas
├── main.tsx      ponto de entrada
└── index.scss    estilos globais
```

## Como adicionar um projeto

Os projetos vêm da portfolio-api, então cadastre o item lá, com `id`, `titulo`, `descricao`, `url` (site publicado) e `url_github` (código). O card é criado automaticamente.

Dois campos são opcionais:

- `imagem`: captura de tela do projeto, salva em `public/projetos/` e informada como `/projetos/nome-do-arquivo.png`. Sem ela, o card mostra o título no lugar.
- `url_github_backend`: repositório do back-end. Com ele, o card exibe os botões "Front-end" e "Back-end" no lugar de "Código".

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

## Testes com Cucumber

Os cenários são escritos em português, na pasta [features/](features/), e abrem o site inteiro com a API simulada. São 4 cenários, só dos fluxos principais:

- **Projetos**: os projetos aparecem, e um aviso surge quando a API falha
- **Contatos**: a mensagem abre o WhatsApp, e o formulário vazio não é enviado

```bash
npm run test:cucumber
```

O GitHub roda o lint, os testes, os cenários do Cucumber e o build a cada push no `main` e em cada pull request ([ci.yml](.github/workflows/ci.yml)).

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

## Segurança

- Cabeçalhos de segurança e política de conteúdo (CSP) no `vercel.json`, que também impede o site de ser exibido dentro de outra página. Um recurso externo novo precisa ser liberado no CSP.
- Formulário de contato: o nome e a mensagem não são armazenados no site e servem apenas para abrir a conversa no WhatsApp.
- Links externos dos projetos abrem com `rel="noopener noreferrer"`.
- Variáveis `VITE_` vão para o navegador, por isso não guardam segredos.

## Licença

O código está sob a licença MIT (veja o arquivo [LICENSE](LICENSE)).
A licença não inclui minha foto, meu nome, meus textos pessoais nem a logo.

A ilustração `developer_blue.svg` é do [unDraw](https://undraw.co/license) e não está coberta pela licença MIT deste projeto.
