import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Card from '.'

const projeto = {
    titulo: 'Projeto Teste',
    descricao: 'Descrição do projeto',
    url: 'https://exemplo.com',
    url_github: 'https://github.com/exemplo/front',
}

describe('Card', () => {
    it('mostra um único link de código quando não há back-end', () => {
        render(<Card {...projeto} />)

        expect(screen.getByRole('link', { name: 'Ver projeto' })).toHaveAttribute('href', projeto.url)
        expect(screen.getByRole('link', { name: 'Código' })).toHaveAttribute('href', projeto.url_github)
        expect(screen.queryByRole('link', { name: 'Back-end' })).not.toBeInTheDocument()
        expect(screen.queryByRole('img')).not.toBeInTheDocument()
    })

    it('mostra front-end, back-end e imagem quando informados', () => {
        const backend = 'https://github.com/exemplo/api'
        render(<Card {...projeto} url_github_backend={backend} imagem='/tela.png' />)

        expect(screen.getByRole('link', { name: 'Front-end' })).toHaveAttribute('href', projeto.url_github)
        expect(screen.getByRole('link', { name: 'Back-end' })).toHaveAttribute('href', backend)
        expect(screen.getByRole('img', { name: 'Tela do projeto Projeto Teste' })).toHaveAttribute('src', '/tela.png')
    })
})
