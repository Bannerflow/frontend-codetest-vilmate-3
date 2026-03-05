import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/layouts/AppLayout.tsx'
import { PokemonListPage } from '@/pages/pokemon-list/PokemonListPage'
import { PokemonPage } from '@/pages/pokemon-details/PokemonPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <PokemonListPage />,
      },
      {
        path: 'pokemon',
        element: <PokemonPage />,
      }
    ],
  },
]
)
