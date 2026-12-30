import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import projetosLocais from "../../data/projetos";

function Projetos() {
    // Começa com a lista local, para a página não ficar vazia enquanto a API responde
    const [projetos, setProjetos] = useState(projetosLocais);

    useEffect(() => {
        const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, "");
        if (!apiUrl) return;

        const controle = new AbortController();

        axios.get(`${apiUrl}/projects`, { signal: controle.signal })
            .then(({ data }) => {
                if (Array.isArray(data) && data.length > 0) setProjetos(data);
            })
            // Se a API não responder, a lista local continua na tela
            .catch(() => {});

        return () => controle.abort();
    }, []);

    return (
        <section className={styles.projetos}>
            <h1>Meus Projetos</h1>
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
