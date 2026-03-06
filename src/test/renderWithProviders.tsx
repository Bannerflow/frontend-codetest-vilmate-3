import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { pokemonApi } from '@/shared/api/pokemonApi'

function LocationDisplay() {
  const location = useLocation()
  return <div data-testid="location-display">{location.search}</div>
}

export function renderWithProviders(ui: React.ReactElement, { initialEntries = ['/'] }: { initialEntries?: string[] } = {}) {
  const store = configureStore({
    reducer: {
      [pokemonApi.reducerPath]: pokemonApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(pokemonApi.middleware),
  })

  const result = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        <LocationDisplay />
        {ui}
      </MemoryRouter>
    </Provider>,
  )

  return {
    store,
    ...result,
  }
}
