import { Link } from 'react-router-dom'
import type { PokemonListItem } from '@/shared/types/pokemonApi.types.ts'
import { getPokemonImageById } from '@/shared/lib/pokemon/getPokemonImage.ts'

import styles from './PokemonCard.module.css'

type Props = PokemonListItem

export const PokemonCard = ({ name, id }: Props) => {
  const image = getPokemonImageById(id)

  return (
    <li>
      <Link to={`/pokemon/${id}`} className={styles.card}>
        <img src={image} alt={name} className={styles.image} />
        <span className={styles.name}>{name}</span>
      </Link>
    </li>
  )
}
