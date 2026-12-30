import { useEffect, useState } from "react";
import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import projetosLocais from "../../data/projetos";
import { buscarProjetos } from "../../data/buscarProjetos";

function Projetos() {
    // Começa com a lista local, para a página não ficar vazia enquanto a API responde
    const [projetos, setProjetos] = useState(projetosLocais);

    useEffect(() => {
        const controle = new AbortController();

        buscarProjetos(controle.signal).then((daApi) => {
            if (daApi) setProjetos(daApi);
        });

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
