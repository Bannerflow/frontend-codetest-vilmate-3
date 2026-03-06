import { extractPokemonId } from '@/shared/lib/pokemon/extractPokemonId'
import type { EvolutionNode, PokemonListItem } from '@/shared/types/pokemonApi.types'

export const getEvolutionNodes = (chain?: EvolutionNode) => {
  if (!chain) return []

  const result: PokemonListItem[] = []

  const traverse = (node: EvolutionNode) => {
    result.push({
      id: extractPokemonId(node.species.url),
      name: node.species.name,
    })

    node.evolves_to.forEach(traverse)
  }

  traverse(chain)

  return result
}
