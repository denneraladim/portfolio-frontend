import { Link } from 'react-router-dom';
import styles from './Header.module.scss'
import { useState } from 'react';


function Header() {

const [showMenu, setShowMenu] = useState(false)
const toggleMenu = () => {
    setShowMenu(!showMenu)
}

    return (
        <header className={styles.header}>
            <Link to='/' className={styles.logo}>
              <span className={styles.nome}>Denner Aladim</span>
              <span className={styles.cargo}>Desenvolvedor Full-Stack</span>
            </Link>
           
            <nav 
              className={`${styles.menuSandwich}
              ${showMenu ? styles.show : ''}`}
              onClick={toggleMenu}
            >
                <Link to='/'>Home</Link>
                <Link to='/sobre'>Sobre</Link>
                <Link to='/projetos'>Projetos</Link>
                <Link to='/contatos'>Contatos</Link>
            </nav>
            <button
              type='button'
              className={styles.menuButton}
              onClick={toggleMenu}
              aria-label={showMenu ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={showMenu}
            >
               <span className={styles.linha}></span>
                <span className={styles.linha}></span>
                <span className={styles.linha}></span>
            </button>
        </header>
    )
}

export default Header;