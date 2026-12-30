import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import projetos from "../../data/projetos";

function Projetos() {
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
