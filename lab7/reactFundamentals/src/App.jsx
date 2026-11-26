// <> </> fragment can be used to wrap multiple elements as one  
//Component can be called as html tag 
//The Tag must be closed 
//Component's First Character must be Capitalized

function Hello(args){
  return (
    <>
    <h2>Book Name: {args.name}</h2>
    <h2>Book Price: ${args.price}</h2>
    <h2>Book Author: {args.author}</h2>
    <h1>------------------------------</h1>
    <br></br>
    <br></br>
    </>
  )

}

export default function App(){
  return (
    <>
      <h1> Hello, React!</h1>
      <br></br>
      <br></br>
      <Hello name="Gatsby" price={12} author="Ashwani" />
      <Hello name="Mockingbird" price={14} author="Ayush " />
      <Hello name="1984" price={13} author="Larper" />
    </>
  );
};