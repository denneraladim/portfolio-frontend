import styles from './Footer.module.scss'

function Footer()  {
    return (
        <footer className={styles.footer}>
          Desenvolvido por Denner Aladim &copy; {new Date().getFullYear()}
        </footer>
    )
}

export default Footer;