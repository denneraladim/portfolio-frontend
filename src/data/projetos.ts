
export interface Projeto {
    id: number;
    titulo: string;
    descricao: string;
    url: string;
    url_github: string; // código do front-end
    url_github_backend?: string; // só para projetos com back-end
    imagem?: string; // arquivo em public/, ex.: /projetos/agencia-turismo.png
}
