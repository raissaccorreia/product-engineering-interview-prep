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

export const stringToSnakeCase = (value: string) => value.replace(/\W+/g, " ").toLowerCase().split(' ').join('_')

export const findMovieInList = (value: string, moviesList: Movie[]) =>
  moviesList.find(movie => movie.title === value || movie.id === stringToSnakeCase(value))
  
export const removeMovieFromList = (title: string, movieList: Movie[]) => {
   const obj = movieList.find(m => m.title === title);
   const index = movieList.indexOf(obj)
   if (index > -1) { 
      return moviesList.splice(index, 1)
   }
 }

export function App() {
  const [moviesList, setMoviesList] = React.useState<Movie[]>(movies)
  const [selectedMovie, setSelectedMovie] = React.useState<Movie | null>(null)
  const [newMovie, setNewMovie] = React.useState<string>("")
  
  const handleAddMovie = () => {
     const title = newMovie.trim()
     if (!title) return
     if (findMovieInList(title, moviesList)) return
     const newMovieId = stringToSnakeCase(title)
     setMoviesList(currentMovies => [...currentMovies,{ id: newMovieId, title: title }])
     setNewMovie("")
  }
  
  const removeMovie = (movie: Movie) => {
     const removedList = removeMovieFromList(movie.title, moviesList)
     setMoviesList(removedList)
  }

  return (
    <main>
      <h1>Pick the next movie</h1>
      <ul>
        {moviesList.map(movie => (
          <li key={movie.id}>
            <button 
              type="button"
              onClick={(e) => setSelectedMovie(movie)}
            >
             {movie.title}
            </button>
            <button
               type="button"
               onClick={(e) => removeMovie(movie)}
             >
            X
            </button>
          </li>
        ))}
      </ul>
      <p className="selection" role="status">
         {selectedMovie ? selectedMovie.title : "No movie selected."}
     </p>
     <form onSubmit={(e) => {
        e.preventDefault()
        handleAddMovie()
      }}>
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
