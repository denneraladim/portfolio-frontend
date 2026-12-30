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
        vi.unstubAllEnvs()
        vi.unstubAllGlobals()
    })

    it('mostra os projetos da API', async () => {
        vi.stubEnv('VITE_API_URL', 'https://api.exemplo.com/')
        const fetchFalso = vi.fn().mockResolvedValue({ ok: true, json: async () => [projetoDaApi] })
        vi.stubGlobal('fetch', fetchFalso)

        render(<Projetos />)

        expect(await screen.findByRole('heading', { name: 'Projeto vindo da API' })).toBeInTheDocument()
        expect(fetchFalso).toHaveBeenCalledWith('https://api.exemplo.com/projects', expect.anything())
    })

    it('mantém a lista local quando a API falha', async () => {
        vi.stubEnv('VITE_API_URL', 'https://api.exemplo.com')
        const fetchFalso = vi.fn().mockRejectedValue(new Error('sem conexão'))
        vi.stubGlobal('fetch', fetchFalso)

        render(<Projetos />)

        await vi.waitFor(() => expect(fetchFalso).toHaveBeenCalled())
        expect(screen.getByRole('heading', { name: 'Agência Turismo' })).toBeInTheDocument()
    })
})
