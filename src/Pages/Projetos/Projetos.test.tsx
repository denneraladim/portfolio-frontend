import { render, screen } from '@testing-library/react'
import { api } from '../../services/api'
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
        const getFalso = vi.spyOn(api, 'get').mockResolvedValue({ data: [projetoDaApi] })

        render(<Projetos />)

        expect(await screen.findByRole('heading', { name: 'Projeto vindo da API' })).toBeInTheDocument()
        expect(getFalso).toHaveBeenCalledWith('/projects', expect.anything())
    })

    it('mostra um aviso quando a API falha', async () => {
        const getFalso = vi.spyOn(api, 'get').mockRejectedValue(new Error('sem conexão'))

        render(<Projetos />)

        expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os projetos.')
        expect(getFalso).toHaveBeenCalled()
    })
})
