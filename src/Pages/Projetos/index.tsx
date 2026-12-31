import { useEffect, useState } from "react";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import type { Projeto } from "../../data/projetos";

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
            <p className={styles.dica}><span aria-hidden="true">💻</span> O código é melhor visualizado no computador.</p>
            {situacao === "carregando" && <p className={styles.aviso}>Carregando projetos...</p>}
            {situacao === "erro" && <p className={styles.aviso} role="alert">Não foi possível carregar os projetos.</p>}
            <ul className={styles.lista}>
                {projetos.map(({ id, ...projeto }) => (
                    <li key={id}>
                        <Card {...projeto} />
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Projetos;
