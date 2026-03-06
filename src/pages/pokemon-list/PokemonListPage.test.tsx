import { screen, waitFor } from '@testing-library/react'
import { renderWithProviders } from '@/test/renderWithProviders'
import { PokemonListPage } from './PokemonListPage'

import userEvent from '@testing-library/user-event'

describe('PokemonListPage', () => {
  let user: ReturnType<typeof userEvent.setup>

  beforeEach(() => {
    user = userEvent.setup()
  })

  test('shows loading skeletons', () => {
    renderWithProviders(<PokemonListPage />)

    const skeletons = screen.getAllByTestId('pokemon-skeleton')

    expect(skeletons).toHaveLength(10)
  })

  test('renders pokemon list', async () => {
    renderWithProviders(<PokemonListPage />)

    expect(await screen.findByText(/^pokemon-1$/i)).toBeInTheDocument()
  })

  test('renders 10 pokemons', async () => {
    renderWithProviders(<PokemonListPage />)

    const items = await screen.findAllByRole('listitem')

    expect(items).toHaveLength(10)
  })

  test('pokemon cards have images', async () => {
    renderWithProviders(<PokemonListPage />)

    const images = await screen.findAllByRole('img')

    expect(images).toHaveLength(10)
  })

  test('loads next page when next button clicked', async () => {
    renderWithProviders(<PokemonListPage />)

    await screen.findByText(/^pokemon-1$/i)

    const nextButton = screen.getByRole('button', { name: /next/i })

    await user.click(nextButton)

    const items = await screen.findAllByRole('listitem')

    expect(items).toHaveLength(10)
  })

  test('can navigate back with previous button', async () => {
    renderWithProviders(<PokemonListPage />)

    const nextButton = await screen.findByRole('button', { name: /next/i })

    await user.click(nextButton)

    const prevButton = await screen.findByRole('button', { name: /previous/i })

    await user.click(prevButton)

    const items = await screen.findAllByRole('listitem')

    expect(items).toHaveLength(10)
  })

  test('next page loads different pokemons', async () => {
    renderWithProviders(<PokemonListPage />)

    expect(await screen.findByText(/^pokemon-1$/i)).toBeInTheDocument()

    const nextButton = screen.getByRole('button', { name: /next/i })

    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.queryByText(/^pokemon-1$/i)).not.toBeInTheDocument()
    })
  })

  test('updates url when next page clicked', async () => {
    renderWithProviders(<PokemonListPage />)

    const nextButton = await screen.findByRole('button', { name: /next/i })

    await user.click(nextButton)

    await waitFor(() => {
      expect(screen.getByTestId('location-display')).toHaveTextContent('offset=10')
    })
  })

  test('restores page from url offset', async () => {
    renderWithProviders(<PokemonListPage />, {
      initialEntries: ['/pokemon?offset=20'],
    })

    expect(await screen.findByText(/pokemon-21/i)).toBeInTheDocument()
  })
})
