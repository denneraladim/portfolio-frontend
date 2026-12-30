import { useEffect, useState } from "react";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import { api } from "../../services/api";
import type { Projeto } from "../../data/projetos";

function Projetos() {
    const [projetos, setProjetos] = useState<Projeto[]>([]);
    const [situacao, setSituacao] = useState("carregando");

    useEffect(() => {
        const controle = new AbortController();

        api.get<Projeto[]>("/projects", { signal: controle.signal })
            .then(({ data }) => {
                if (!Array.isArray(data)) return setSituacao("erro");
                setProjetos(data);
                setSituacao("pronto");
            })
            .catch(() => {
                // O cancelamento ao sair da página não é um erro
                if (!controle.signal.aborted) setSituacao("erro");
            });

        return () => controle.abort();
    }, []);

    return (
        <section className={styles.projetos}>
            <h1>Meus Projetos</h1>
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
