import React, { useState } from 'react'

export type Book = {
   id: string;
   title: string;
   read: boolean;
}

const books: Book[] = [
   {id: "1", title: "O Mágico de Oz", read: false},
   {id: "2", title: "O Conde de Monte Cristo", read: false},
   {id: "3", title: "O Leviatã", read: false},
]

export function App() {
  const [bookList, setBookList] = useState<Book[]>(books)
  const [selected, setSelected] = useState<Book | null>(null)
  
  const handleRead = (b: Book) => {
     let updatedBookList = bookList.map(
        book => b.id === book.id ? {...book, read: true} : book)
     setBookList(updatedBookList)
  }
  
  const handleRemove = (b: Book) => {
     let index = bookList.indexOf(book => b.id === book.id)
     let updatedBookList = bookList.splice(index, 0)
     setBookList(updatedBookList)
  }
  
  const findBook = (book: Book) => bookList.find(b => b.id === book.id)
  
  return (
    <main>
      <h1>Reading list</h1>
      <p>Keep track of the books you want to read.</p>
      
      {selected && findBook(selected) ? <p>Selected: {selected.title}</p> : <p>No book selected.</p>}
      
      {bookList.length == 0 && <p>Oh no! We have no Books!</p>}
      
      <ul>
      {bookList.length > 0 && bookList.map((b: Book) => {
         return(
            <li key={b.id}>
               <button onClick={(e) => setSelected(b)}>{b.title}</button>
               {b.read ? <p>Read</p> : <button onClick={e => handleRead(b)}>Mark as Read</button>}
               <button onClick={e => handleRemove(b)}>Remove</button>
            </li>
      )})}
      </ul>
    </main>
  )
}
