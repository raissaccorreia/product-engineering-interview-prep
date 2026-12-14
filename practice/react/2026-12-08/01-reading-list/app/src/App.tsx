import React, { useState, useMemo } from 'react'
import { countBooksByStatus } from "../../count-books.ts"

export type Book = {
   id: string;
   title: string;
   read: boolean;
}

export type FilterState = "All" | "Read" | "Unread"

const books: Book[] = [
   {id: "1", title: "O Mágico de Oz", read: false},
   {id: "2", title: "O Conde de Monte Cristo", read: false},
   {id: "3", title: "O Leviatã", read: false},
]

export function App() {
  const [bookList, setBookList] = useState<Book[]>(books)
  const [selected, setSelected] = useState<Book | null>(null)
  const [filter, setFilter] = useState<FilterState>("All")
  
  const handleFilter = (state: FilterState) => {
     setFilter(state)
  }
  
  const filteredBooks = useMemo(() => {
     console.count('Cálculo do filtro')
     return bookList.filter(book => {
        if (filter === 'Read') return book.read
        if (filter === 'Unread') return !book.read
        return true
     })
   }, [bookList, filter])
  
  const handleRead = (b: Book) => {
     let updatedBookList = bookList.map(book => b.id === book.id ? {...book, read: !b.read} : book)
     setBookList(updatedBookList)
  }
  
  const handleRemove = (b: Book) => {
     setSelected(b.id === selected?.id ? null : selected)
     setBookList(bookList.filter(book => b.id !== book.id))
  }
  
  const findBook = (book: Book) => bookList.find(b => b.id === book.id)
  
  const booksByStatus = countBooksByStatus(bookList)
  
  return (
    <main>
      <h1>Reading list</h1>
      <p>Keep track of the books you want to read.</p>
      
      {selected && findBook(selected) ? <p>Selected: {selected.title}</p> : <p>No book selected.</p>}
      
      <p>Read: {booksByStatus.read}, Unread: {booksByStatus.unread}</p>
      
      {bookList.length == 0 && <p>Oh no! We have no Books!</p>}
      
      <button onClick={() => handleFilter("All")}>All</button>
      <button onClick={() => handleFilter("Read")}>Read</button>
      <button onClick={() => handleFilter("Unread")}>Unread</button>
      
      {filteredBooks.length == 0 && <p>Nenhum resultado corresponde a este filtro</p>}
      
      <ul>
      {filteredBooks.length > 0 && filteredBooks.map((b: Book) => {
         return(
            <li key={b.id}>
               <button onClick={(e) => setSelected(b)}>{b.title}</button>
               {b.read ? 
                  <button onClick={e => handleRead(b)}>Mark as Unread</button> :
                  <button onClick={e => handleRead(b)}>Mark as Read</button>}
               <button onClick={e => handleRemove(b)}>Remove</button>
            </li>
      )})}
      </ul>
    </main>
  )
}
