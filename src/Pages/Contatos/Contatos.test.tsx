import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Contatos from '.'

// Número fixo para o teste não depender do .env
vi.mock('../../data/contato', () => ({ numeroWhatsApp: '5500000000000' }))

describe('Contatos', () => {
    it('abre o WhatsApp com o nome e a mensagem sem espaços nas pontas', async () => {
        const open = vi.spyOn(window, 'open').mockImplementation(() => null)
        const user = userEvent.setup()
        render(<Contatos />)

        await user.type(screen.getByRole('textbox', { name: 'Seu nome' }), '  Maria  ')
        await user.type(screen.getByRole('textbox', { name: 'Sua mensagem' }), '  Quero um site & um app  ')
        await user.click(screen.getByRole('button', { name: 'Enviar via WhatsApp' }))

        const texto = 'Olá! Meu nome é Maria.\n\nQuero um site & um app'
        expect(open).toHaveBeenCalledExactlyOnceWith(
            `https://wa.me/5500000000000?text=${encodeURIComponent(texto)}`,
            '_blank',
            'noopener,noreferrer'
        )
    })

    it('não aceita campos só com espaços', async () => {
        const open = vi.spyOn(window, 'open').mockImplementation(() => null)
        const user = userEvent.setup()
        render(<Contatos />)

        await user.type(screen.getByRole('textbox', { name: 'Seu nome' }), '   ')
        await user.type(screen.getByRole('textbox', { name: 'Sua mensagem' }), '   ')
        await user.click(screen.getByRole('button', { name: 'Enviar via WhatsApp' }))

        expect(open).not.toHaveBeenCalled()
        expect(screen.getAllByRole('alert')).toHaveLength(2)
    })

    it('não envia com os campos vazios e mostra os avisos', async () => {
        const open = vi.spyOn(window, 'open').mockImplementation(() => null)
        const user = userEvent.setup()
        render(<Contatos />)

        await user.click(screen.getByRole('button', { name: 'Enviar via WhatsApp' }))

        expect(open).not.toHaveBeenCalled()
        expect(screen.getByText('Informe seu nome')).toBeInTheDocument()
        expect(screen.getByText('Escreva sua mensagem')).toBeInTheDocument()
    })
})
