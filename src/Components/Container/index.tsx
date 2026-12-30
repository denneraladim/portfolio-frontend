import type { PropsWithChildren } from 'react'
import styles from './Container.module.scss'

function Container({ children }: PropsWithChildren){
    return (
        <main className={styles.container}>
            {children}
        </main>
    )
}

export default Container;