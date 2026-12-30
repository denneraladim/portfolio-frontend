import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import type { Projeto } from "../../data/projetos";

function Projetos() {
    const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
    const [projetos, setProjetos] = useState<Projeto[]>([]);
    const [situacao, setSituacao] = useState(apiUrl ? "carregando" : "erro");

    useEffect(() => {
        if (!apiUrl) return;

        const controle = new AbortController();

        axios.get<Projeto[]>(`${apiUrl}/projects`, { signal: controle.signal })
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
    }, [apiUrl]);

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
