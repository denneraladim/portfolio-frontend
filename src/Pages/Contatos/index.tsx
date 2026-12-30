import { SubmitEvent, useState } from 'react'
import { numeroWhatsApp } from '../../data/contato'
import styles from './Contatos.module.scss'


function Contatos(){
    const [nome, setNome] = useState('')
    const [mensagem, setMensagem] = useState('')

    function enviar(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        const texto = `Olá! Meu nome é ${nome.trim()}.\n\n${mensagem.trim()}`
        window.open(
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texto)}`,
            '_blank',
            'noopener,noreferrer'
        )
    }

    return (
        <section className={styles.contatos}>
            <h1>Entre em Contato</h1>

            <form className={styles.formulario} onSubmit={enviar}>
                <input
                    type='text'
                    placeholder='Seu Nome'
                    aria-label='Seu nome'
                    autoComplete='name'
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
                <textarea
                    placeholder='Sua Mensagem'
                    aria-label='Sua mensagem'
                    rows={4}
                    required
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                />
                <button type='submit'>Enviar via WhatsApp</button>
            </form>
        </section>
    )
}

export default Contatos;
