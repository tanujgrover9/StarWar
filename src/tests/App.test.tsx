// src/__tests__/App.test.tsx
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { describe, it, beforeEach, afterEach, expect, vi } from 'vitest'
import { App } from '../App'

// Mock API responses
const peopleResponse = {
  count: 1,
  next: null,
  previous: null,
  results: [
    {
      name: 'Luke Skywalker',
      height: '172',
      mass: '77',
      birth_year: '19BBY',
      homeworld: 'https://swapi.dev/api/planets/1/',
      films: ['https://swapi.dev/api/films/1/'],
      species: [],
      url: 'https://swapi.dev/api/people/1/',
      created: '2014-12-09T13:50:51.644000Z',
    },
  ],
}

const planetResponse = {
  name: 'Tatooine',
  terrain: 'desert',
  climate: 'arid',
  population: '200000',
  url: 'https://swapi.dev/api/planets/1/',
}

beforeEach(() => {
  global.fetch = vi.fn((input: any) => {
    if (typeof input === 'string' && input.includes('/people')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(peopleResponse),
      }) as any
    }
    if (typeof input === 'string' && input.includes('/planets/1')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(planetResponse),
      }) as any
    }
    return Promise.resolve({ ok: false }) as any
  }) as any
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App Integration Test', () => {
  it('opens modal with correct details', async () => {
    render(<App />)

    // Wait for the character to render
    await waitFor(() => expect(screen.getByText('Luke Skywalker')).toBeInTheDocument())

    const card = screen.getByText('Luke Skywalker')
    fireEvent.click(card)

    // Wait for modal to appear with details
    await waitFor(() => expect(screen.getByText(/Height:/i)).toBeInTheDocument())
    expect(screen.getByText('Tatooine')).toBeInTheDocument()
  })
})
