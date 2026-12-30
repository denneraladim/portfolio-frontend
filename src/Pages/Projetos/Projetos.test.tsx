import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import Projetos from '.'

const projetoDaApi = {
    id: 99,
    titulo: 'Projeto vindo da API',
    descricao: 'Descrição',
    url: 'https://exemplo.com',
    url_github: 'https://github.com/exemplo/projeto',
}

describe('Projetos', () => {
    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('mostra os projetos da API', async () => {
        const fetchFalso = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify([projetoDaApi])))

        render(<Projetos />)

        expect(await screen.findByRole('heading', { name: 'Projeto vindo da API' })).toBeInTheDocument()
        expect(fetchFalso).toHaveBeenCalledWith('/api/projects', expect.anything())
    })

    it('mostra um aviso quando a API falha', async () => {
        const fetchFalso = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('sem conexão'))

        render(<Projetos />)

        expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os projetos.')
        expect(fetchFalso).toHaveBeenCalled()
    })

    it('mostra um aviso quando a API responde com erro', async () => {
        vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('[]', { status: 500 }))

        render(<Projetos />)

        expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os projetos.')
    })
})
