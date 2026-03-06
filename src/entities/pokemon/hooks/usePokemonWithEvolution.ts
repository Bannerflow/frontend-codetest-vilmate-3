import { skipToken } from '@reduxjs/toolkit/query'
import { useGetPokemonQuery, useGetPokemonSpeciesQuery, useGetEvolutionChainQuery } from '@/shared/api/pokemonApi'

import { getEvolutionNodes } from '@/shared/lib/pokemon/getEvolutionNames'

export const usePokemonWithEvolution = (pokemonId?: number) => {
  const validId: number | typeof skipToken = typeof pokemonId === 'number' && Number.isFinite(pokemonId) ? pokemonId : skipToken

  const { data: pokemon, isLoading, error } = useGetPokemonQuery(validId)

  const { data: species } = useGetPokemonSpeciesQuery(pokemon ? pokemon.id : skipToken)

  const { data: evolution } = useGetEvolutionChainQuery(species ? species.evolution_chain.url : skipToken)

  const evolutions = evolution ? getEvolutionNodes(evolution.chain) : []

  return {
    pokemon,
    evolutions,
    isLoading,
    error,
  }
}
