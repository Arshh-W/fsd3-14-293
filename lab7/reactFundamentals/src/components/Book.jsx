import React from 'react'

function Book(args) {
  return (
     <>
    <h2>Book Name: {args.name}</h2>
    <h2>Book Price: ${args.price}</h2>
    <h2>Book Author: {args.author}</h2>
    <h2> Book Rating : {args.rating}</h2>
    <center><img src={args.imageUrl} alt={args.name} style = {{ width: '200px', height: 'auto' }} /></center>
    <h1>------------------------------</h1>
    <br></br>
    <br></br>
    </>
  )
}

export default Book
