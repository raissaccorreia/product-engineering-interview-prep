type Movie = {
  id: string
  title: string
}

const movies: readonly Movie[] = [
  { id: 'arrival', title: 'Arrival' },
  { id: 'perfect-days', title: 'Perfect Days' },
  { id: 'spirited-away', title: 'Spirited Away' },
]

export function App() {
  return (
    <main>
      <h1>Pick the next movie</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <button type="button">{movie.title}</button>
          </li>
        ))}
      </ul>
      {/* TODO: conecte os botões à seleção e mostre o filme escolhido. */}
      <p className="selection" role="status">No movie selected.</p>
    </main>
  )
}
