import { useForm } from 'react-hook-form'
import { numeroWhatsApp } from '../../data/contato'
import styles from './Contatos.module.scss'

type Formulario = {
    nome: string
    mensagem: string
}

const obrigatorio = (aviso: string) => ({
    validate: (valor: string) => valor.trim() !== '' || aviso
})

function Contatos(){
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<Formulario>({
        defaultValues: { nome: '', mensagem: '' }
    })

    function enviar({ nome, mensagem }: Formulario) {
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

            <form className={styles.formulario} onSubmit={handleSubmit(enviar)} noValidate>
                <div className={styles.campo}>
                    <input
                        type='text'
                        placeholder='Seu Nome'
                        aria-label='Seu nome'
                        aria-required='true'
                        aria-invalid={Boolean(errors.nome)}
                        aria-describedby={errors.nome ? 'erro-nome' : undefined}
                        autoComplete='name'
                        {...register('nome', obrigatorio('Informe seu nome'))}
                    />
                    {errors.nome && (
                        <span id='erro-nome' role='alert'>{errors.nome.message}</span>
                    )}
                </div>
                <div className={styles.campo}>
                    <textarea
                        placeholder='Sua Mensagem'
                        aria-label='Sua mensagem'
                        aria-required='true'
                        aria-invalid={Boolean(errors.mensagem)}
                        aria-describedby={errors.mensagem ? 'erro-mensagem' : undefined}
                        rows={4}
                        {...register('mensagem', obrigatorio('Escreva sua mensagem'))}
                    />
                    {errors.mensagem && (
                        <span id='erro-mensagem' role='alert'>{errors.mensagem.message}</span>
                    )}
                </div>
                <button type='submit'>Enviar via WhatsApp</button>
                <p className={styles.aviso}>
                    Seu nome e sua mensagem não são armazenados neste site. Eles são usados apenas para abrir a conversa no WhatsApp e responder ao seu contato.
                </p>
            </form>
        </section>
    )
}

export default Contatos;
