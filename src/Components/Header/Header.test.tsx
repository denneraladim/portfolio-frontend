import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import Header from '.'

function renderizar() {
    render(
        <MemoryRouter>
            <Header />
        </MemoryRouter>
    )
}

describe('Header', () => {
    it('mostra os links de navegação', () => {
        renderizar()

        expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
        expect(screen.getByRole('link', { name: 'Sobre' })).toHaveAttribute('href', '/sobre')
        expect(screen.getByRole('link', { name: 'Projetos' })).toHaveAttribute('href', '/projetos')
        expect(screen.getByRole('link', { name: 'Contatos' })).toHaveAttribute('href', '/contatos')
    })

    it('abre o menu no botão e fecha ao clicar em um link', async () => {
        const user = userEvent.setup()
        renderizar()

        await user.click(screen.getByRole('button', { name: 'Abrir menu' }))
        expect(screen.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true')

        await user.click(screen.getByRole('link', { name: 'Sobre' }))
        expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
    })
})
