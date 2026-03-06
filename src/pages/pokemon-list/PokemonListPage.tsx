import { useSearchParams } from 'react-router-dom'
import { useGetPokemonsQuery } from '@/shared/api/pokemonApi'
import { PokemonCard } from '@/entities/pokemon/PokemonCard.tsx'
import { Skeleton } from '@/shared/ui/skeleton/Skeleton.tsx'

import styles from './PokemonListPage.module.css'

export const PokemonListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const offset: number = Number(searchParams.get('offset') ?? 0)

  const setOffset = (value: number): void => {
    if (value <= 0) {
      setSearchParams({})
    } else {
      setSearchParams({ offset: value.toString() })
    }
  }

  const { data, isLoading, isFetching, error } = useGetPokemonsQuery(offset)

  if (isLoading) {
    return (
      <ul className={styles.list}>
        {Array.from({ length: 10 }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </ul>
    )
  }

  if (error) {
    return <div>Error loading pokemons</div>
  }

  const page = offset / 10 + 1

  return (
    <>
      {isFetching && <div className={styles.loading}>Loading...</div>}

      <ul className={styles.list}>
        {data?.results.map((pokemon) => (
          <PokemonCard key={pokemon.id} name={pokemon.name} id={pokemon.id} />
        ))}
      </ul>

      <div className={styles.pagination}>
        <button disabled={!data?.previous} onClick={() => setOffset(Math.max(0, offset - 10))}>
          Previous
        </button>

        <span>Page {page}</span>

        <button disabled={!data?.next} onClick={() => setOffset(offset + 10)}>
          Next
        </button>
      </div>
    </>
  )
}
