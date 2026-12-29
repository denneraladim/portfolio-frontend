import { Link } from 'react-router-dom'
import styles from './Home.module.scss'

function Home() {
    return (
            <section className={styles.home}>
                <div className={styles.apresentacao}>
                    <p>
                        Olá! Crio<br />
                        <span>aplicações web completas.</span>
                    </p>
                    <Link to='/sobre' className={`${styles.btn} ${styles.btn_red}`}>
                        Sobre mim
                    </Link>
                </div>
                <figure>
                    <img src="/developer_blue.svg" alt="Imagem da Home" />
                </figure>
            </section>


    )
}

export default Home;