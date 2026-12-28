import type { Projeto } from '../../data/projetos'
import styles from './Card.module.scss'


type CardProps = Omit<Projeto, 'id'>;

function Card(props: CardProps){
    const handleButton = () => {
        window.open(props.url, '_blank');
    };

    const handleButtonCodigo = () => {
        window.open(props.url_github, '_blank');
    };
    
    return (
        <section className={styles.card}>
            <h3>{props.titulo}</h3>
            <p>{props.descricao}</p>
            <div className={styles.card_footer}>
               <button className={styles.card_botao} onClick={handleButtonCodigo} >
                Codigo
            </button>   
            <button className={styles.card_botao} onClick={handleButton} >
                Ver Projeto
            </button>
            </div>
        </section>
    )
}

export default Card;