import { FaGithub } from 'react-icons/fa'
import type { Projeto } from '../../data/projetos'
import styles from './Card.module.scss'


type CardProps = Omit<Projeto, 'id'> & { mostrarDica?: boolean };

function Card({ titulo, descricao, url, url_github, url_github_backend, imagem, mostrarDica }: CardProps){
    return (
        <article className={styles.card}>
            {imagem ? (
                <img className={styles.imagem} src={imagem} alt={`Tela do projeto ${titulo}`} loading='lazy' />
            ) : (
                <div className={`${styles.imagem} ${styles.semImagem}`} aria-hidden='true'>{titulo}</div>
            )}

            <div className={styles.conteudo}>
                <h3>{titulo}</h3>
                <p>{descricao}</p>

                <div className={styles.botoes}>
                    <a className={`${styles.botao} ${styles.botaoProjeto}`} href={url} target='_blank' rel='noopener noreferrer'>
                        Ver projeto
                    </a>
                    <a className={`${styles.botao} ${styles.botaoCodigo}`} href={url_github} target='_blank' rel='noopener noreferrer'>
                        <FaGithub aria-hidden='true' />
                        {url_github_backend ? 'Front-end' : 'Código'}
                    </a>
                    {url_github_backend && (
                        <a className={`${styles.botao} ${styles.botaoCodigo}`} href={url_github_backend} target='_blank' rel='noopener noreferrer'>
                            <FaGithub aria-hidden='true' />
                            Back-end
                        </a>
                    )}
                </div>
                {mostrarDica && (
                    <p className={styles.dica}><span aria-hidden='true'>💻</span> O código é melhor visualizado no computador.</p>
                )}
            </div>
        </article>
    )
}

export default Card;
