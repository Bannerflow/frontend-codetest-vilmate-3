import { Link, useParams } from 'react-router-dom'

import { usePokemonWithEvolution } from '@/entities/pokemon/hooks/usePokemonWithEvolution'

import styles from './PokemonPage.module.css'
import { getPokemonImageById } from '@/shared/lib/pokemon/getPokemonImage.ts'

export const PokemonPage = () => {
  const { id } = useParams()
  const pokemonId = Number(id)

  if (!Number.isFinite(pokemonId)) {
    return <div>Invalid pokemon id</div>
  }

  const { pokemon, evolutions, isLoading, error } = usePokemonWithEvolution(pokemonId)

  if (isLoading) return <div>Loading...</div>

  if (error) {
    return <div>Error loading pokemon</div>
  }

  return (
    <div>
      <h1>{pokemon?.name}</h1>

      <img alt={pokemon?.name} src={pokemon?.sprites.front_default} />

      <h2>Abilities</h2>
      <ul>
        {pokemon?.abilities.map((a) => (
          <li key={a.ability.name}>{a.ability.name}</li>
        ))}
      </ul>

      <h2>Evolutions</h2>

      {evolutions.length === 0 ? (
        <p>No evolutions</p>
      ) : (
        <div className={styles.evolutionChain}>
          {evolutions.map((p, index) => {
            const isCurrent = p.id === pokemon?.id

            return (
              <div key={p.id} className={styles.evolution}>
                {isCurrent ? (
                  <div className={styles.current}>
                    <img className={styles.image} src={getPokemonImageById(p.id)} alt={p.name} />
                    <strong>{p.name}</strong>
                  </div>
                ) : (
                  <Link to={`/pokemon/${p.id}`}>
                    <img className={styles.image} src={getPokemonImageById(p.id)} alt={p.name} />
                    {p.name}
                  </Link>
                )}

                {index < evolutions.length - 1 && <span className={styles.arrow}>→</span>}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
