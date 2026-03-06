import { http, HttpResponse } from 'msw'
import { POKEMON_ENDPOINT } from '@/shared/api/constants.ts'

function generatePokemons(offset: number, limit: number) {
  return Array.from({ length: limit }, (_, i) => {
    const id = offset + i + 1

    return {
      name: `pokemon-${id}`,
      url: `${POKEMON_ENDPOINT}/${id}/`,
    }
  })
}

export const handlers = [
  http.get(POKEMON_ENDPOINT, ({ request }) => {
    const url = new URL(request.url)

    const offset = Number(url.searchParams.get('offset') ?? '0')
    const limit = Number(url.searchParams.get('limit') ?? '10')

    return HttpResponse.json({
      count: 1000,

      next: `${POKEMON_ENDPOINT}?offset=${offset + limit}&limit=${limit}`,

      previous: offset > 0 ? `${POKEMON_ENDPOINT}?offset=${offset - limit}&limit=${limit}` : null,

      results: generatePokemons(offset, limit),
    })
  }),
]
