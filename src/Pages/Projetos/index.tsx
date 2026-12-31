import { useEffect, useState } from "react";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import type { Projeto } from "../../data/projetos";

// TEMPORÁRIO: card para testar o layout. Remover depois do teste.
const CARD_DE_TESTE: Projeto = {
    id: -1,
    titulo: "Card de teste",
    descricao: "Card temporário para testar o layout da página.",
    url: "https://portfolio-frontend-topaz-pi.vercel.app",
    url_github: "https://github.com/denneraladim",
};

function Projetos() {
    const [projetos, setProjetos] = useState<Projeto[]>([]);
    const [situacao, setSituacao] = useState("carregando");

    useEffect(() => {
        const controle = new AbortController();

        // O Render gratuito pode demorar a acordar
        const limite = setTimeout(() => controle.abort(), 90_000);
        let ativo = true;

        fetch("/api/projects", { signal: controle.signal })
            .then(async (resposta) => {
                if (!resposta.ok) return setSituacao("erro");
                const dados: unknown = await resposta.json();
                if (!Array.isArray(dados)) return setSituacao("erro");
                setProjetos(dados);
                setSituacao("pronto");
            })
            .catch(() => {
                if (ativo) setSituacao("erro");
            })
            .finally(() => clearTimeout(limite));

        return () => {
            ativo = false;
            clearTimeout(limite);
            controle.abort();
        };
    }, []);

    return (
        <section className={styles.projetos}>
            <h1>Meus Projetos</h1>
            {situacao === "carregando" && <p className={styles.aviso}>Carregando projetos...</p>}
            {situacao === "erro" && <p className={styles.aviso} role="alert">Não foi possível carregar os projetos.</p>}
            <ul className={styles.lista}>
                {(situacao === "pronto" ? [...projetos, CARD_DE_TESTE] : projetos).map(({ id, ...projeto }, indice) => (
                    <li key={id}>
                        <Card {...projeto} mostrarDica={indice === 0} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projetos;
