import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { PokemonListResponse, PokemonDetails, PokemonSpecies, EvolutionChain, PokemonListItem } from '../types/pokemonApi.types.ts'
import { mapPokemonListResponse } from '@/shared/lib/pokemon/pokemonMappers.ts'
import { POKE_API_BASE_URL } from '@/shared/api/constants.ts'

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',

  baseQuery: fetchBaseQuery({
    baseUrl: POKE_API_BASE_URL,
  }),

  endpoints: (builder) => ({
    getPokemons: builder.query<PokemonListResponse<PokemonListItem>, number>({
      query: (offset = 0) => `pokemon?limit=10&offset=${offset}`,
      keepUnusedDataFor: 300,
      transformResponse: mapPokemonListResponse,
    }),

    getPokemon: builder.query<PokemonDetails, number>({
      query: (id) => `pokemon/${id}`,
      keepUnusedDataFor: 300,
    }),

    getPokemonSpecies: builder.query<PokemonSpecies, number>({
      query: (id) => `pokemon-species/${id}`,
      keepUnusedDataFor: 300,
    }),

    getEvolutionChain: builder.query<EvolutionChain, string>({
      query: (url) => url,
    }),
  }),
})

export const { useGetPokemonsQuery, useGetPokemonQuery, useGetPokemonSpeciesQuery, useGetEvolutionChainQuery } = pokemonApi
