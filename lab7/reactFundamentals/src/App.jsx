// <> </> fragment can be used to wrap multiple elements as one  
//Component can be called as html tag 
//The Tag must be closed 
//Component's First Character must be Capitalized

import React from 'react';
import BookList from './components/BookList.jsx';
export default function App(){
  return (
    <>
      <h1> Hello, React!</h1>
      <br></br>
      <br></br>
      <BookList/>
    </>
  );
};