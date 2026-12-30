import styles from './Page404.module.scss'

function Page404(){
    return (
        <>
            <section className={styles.page404}>
                <h2 className={styles.titulo2}>Algo deu errado!</h2>
                <div className={styles.textos}>
                    <span className={styles.texto_grande}>404</span><br/>
                    <strong className={styles.texto_vermelho}>Página Não Localizada!</strong>
            </div>
            </section>
         
        </>
    )
}

export default Page404;