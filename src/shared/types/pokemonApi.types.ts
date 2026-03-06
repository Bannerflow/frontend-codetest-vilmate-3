export interface PokemonListItem {
  id: number
  name: string
}

export interface PokemonApiListItem {
  url: string
  name: string
}

export interface PokemonListResponse<ListItem> {
  count: number
  next: string | null
  previous: string | null
  results: ListItem[]
}

export interface PokemonDetails {
  id: number
  name: string
  abilities: {
    ability: {
      name: string
    }
  }[]
  sprites: {
    front_default: string
  }
}

export interface PokemonSpecies {
  evolution_chain: {
    url: string
  }
}

export interface EvolutionChain {
  chain: EvolutionNode
}

export interface EvolutionNode {
  species: {
    name: string
    url: string
  }
  evolves_to: EvolutionNode[]
}
