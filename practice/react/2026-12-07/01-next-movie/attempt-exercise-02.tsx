import React from "react";

type Movie = {
  id: string
  title: string
}

const movies: Movie[] = [
  { id: 'arrival', title: 'Arrival' },
  { id: 'perfect-days', title: 'Perfect Days' },
  { id: 'spirited-away', title: 'Spirited Away' },
]

export const stringToSnakeCase = (value) => value.replace(/\W+/g, " ").toLowerCase().split(' ').join('_')

export function App() {
  const [selectedMovie, setSelectedMovie] = React.useState<Movie | null>(null)
  const [newMovie, setNewMovie] = React.useState<String>("")
  
  const handleAddMovie = () => {
     const newMovieId = stringToSnakeCase(newMovie)
     movies.push({id: newMovieId, title: newMovie})
  }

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
     <form onSubmit={handleAddMovie}>
        <input
           id="newMovie"
           name="newMovie"
           value={newMovie}
           onChange={e => setNewMovie(e.currentTarget.value)}
        />
        <button type="submit">Add New Movie</button>
    </form>
    </main>
  )
}
