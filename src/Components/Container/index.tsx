import type { PropsWithChildren } from 'react'
import styles from './Container.module.scss'

function Container({ children }: PropsWithChildren){
    return (
        <section className={styles.container}>
            {children}
        </section>
    )
}

export default Container;