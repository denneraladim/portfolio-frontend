import { Link } from 'react-router-dom'
import styles from './Home.module.scss'

function Home() {
    return (
            <section className={styles.home}>
                <div className={styles.apresentacao}>
                    <h1>
                        Olá! Desenvolvo<br />
                        <span>aplicações web.</span>
                    </h1>
                    <div className={styles.botoes}>
                        <Link to='/projetos' className={`${styles.btn} ${styles.btn_red}`}>
                            Ver projetos
                        </Link>
                        <Link to='/sobre' className={`${styles.btn} ${styles.btn_outline}`}>
                            Sobre mim
                        </Link>
                    </div>
                </div>
                <figure>
                    <img src="/developer_blue.svg" alt="Ilustração de uma pessoa programando" />
                </figure>
            </section>


    )
}

export default Home;