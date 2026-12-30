import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import projetos from "../../data/projetos";

function Projetos() {
    return (
        <section className={styles.projetos}>
            <h2>Meus Projetos</h2>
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
