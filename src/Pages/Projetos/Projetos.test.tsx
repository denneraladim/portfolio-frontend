import { render, screen } from '@testing-library/react'
import axios from 'axios'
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
        vi.restoreAllMocks()
    })

    it('mostra os projetos da API', async () => {
        vi.stubEnv('VITE_API_URL', 'https://api.exemplo.com/')
        const getFalso = vi.spyOn(axios, 'get').mockResolvedValue({ data: [projetoDaApi] })

        render(<Projetos />)

        expect(await screen.findByRole('heading', { name: 'Projeto vindo da API' })).toBeInTheDocument()
        expect(getFalso).toHaveBeenCalledWith('https://api.exemplo.com/projects', expect.anything())
    })

    it('mantém a lista local quando a API falha', async () => {
        vi.stubEnv('VITE_API_URL', 'https://api.exemplo.com')
        const getFalso = vi.spyOn(axios, 'get').mockRejectedValue(new Error('sem conexão'))

        render(<Projetos />)

        await vi.waitFor(() => expect(getFalso).toHaveBeenCalled())
        expect(screen.getByRole('heading', { name: 'Agência Turismo' })).toBeInTheDocument()
    })
})
