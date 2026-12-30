import axios from 'axios'

// Em desenvolvimento o proxy do Vite repassa /api; no site publicado, a Vercel (vercel.json)
export const api = axios.create({
    baseURL: '/api',
    // O servidor pode levar um tempo para acordar
    timeout: 90_000,
})
