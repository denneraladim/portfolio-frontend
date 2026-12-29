import Card from "../../Components/Card";
import styles from './Projetos.module.scss'
import projetos from "../../data/projetos";

function Projetos() {
    return (
        <section className={styles.projetos}>
            <h2>Meus Projetos</h2>
            <div className={styles.lista}>
                {projetos.map(({ id, ...projeto }) => (
                    <Card key={id} {...projeto} />
                ))}
            </div>
        </section>
    )
}

export default Projetos;
