import { extractPokemonId } from '@/shared/lib/pokemon/extractPokemonId.ts'
import { type PokemonApiListItem, type PokemonListItem, type PokemonListResponse } from '@/shared/types/pokemonApi.types.ts'

export const mapPokemonListResponse = (response: PokemonListResponse<PokemonApiListItem>): PokemonListResponse<PokemonListItem> => ({
  ...response,
  results: response.results.map((pokemon) => ({
    id: extractPokemonId(pokemon.url),
    name: pokemon.name,
  })),
})
