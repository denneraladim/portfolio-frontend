import type { Projeto } from './projetos'

// Devolve os projetos da API, ou null quando ela não está configurada ou não responde
export async function buscarProjetos(signal: AbortSignal): Promise<Projeto[] | null> {
    const apiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '')
    if (!apiUrl) return null

    try {
        const resposta = await fetch(`${apiUrl}/projects`, { signal })
        if (!resposta.ok) return null

        const dados: unknown = await resposta.json()
        return Array.isArray(dados) && dados.length > 0 ? (dados as Projeto[]) : null
    } catch {
        return null
    }
}
