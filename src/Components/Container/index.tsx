import type { PropsWithChildren } from 'react'
import styles from './Container.module.css'

function Container({ children }: PropsWithChildren){
    return (
        <section className={styles.container}>
            {children}
        </section>
    )
}

export default Container;