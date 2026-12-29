
export interface Projeto {
    id: number;
    titulo: string;
    descricao: string;
    url: string;
    url_github: string; // código do front-end
    url_github_backend?: string; // só para projetos com back-end
    imagem?: string; // arquivo em public/, ex.: /projetos/agencia-turismo.png
}

const projetos: Projeto[] = [
    {
        id: 1,
        titulo: "Agência Turismo",
        descricao: "Sistema full-stack de uma agência de turismo fictícia: destinos, pedidos de orçamento, login e área administrativa. Feito com React, TypeScript, Sass, Node.js, Express, Prisma e PostgreSQL(Neon).",
        url: "https://agencia-turismo-frontend.vercel.app/",
        url_github: "https://github.com/denneraladim/agencia-turismo-frontend",
        url_github_backend: "https://github.com/denneraladim/agencia-turismo-api",
        imagem: "/projetos/agencia-turismo.png"
    }
];

export default projetos;
