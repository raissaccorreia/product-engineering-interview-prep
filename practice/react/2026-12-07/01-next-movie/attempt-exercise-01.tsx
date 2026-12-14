import React from "react";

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
  const [selectedMovie, setSelectedMovie] = React.useState<Movie | null>(null)
  return (
    <main>
      <h1>Pick the next movie</h1>
      <ul>
        {movies.map(movie => (
          <li key={movie.id}>
            <button 
               type="button"
              onClick={(e) => setSelectedMovie(movie)}
            >
             {movie.title}
            </button>
          </li>
        ))}
      </ul>
      <p className="selection" role="status">
         {selectedMovie ? selectedMovie.title : "No movie selected."}
     </p>
    </main>
  )
}
