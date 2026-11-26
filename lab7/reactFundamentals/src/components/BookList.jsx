import React from 'react'
import Book from './Book.jsx';
import books from '../data.js';
function BookList() {
  return (
    <>
    {books.map((book) => (
        <Book key={book.name} name={book.name} price={book.price} author={book.author} imageUrl={book.imageUrl} rating={book.rating} />
      ))}
      <Book {...books[0]} />
      </>
  )
}

export default BookList