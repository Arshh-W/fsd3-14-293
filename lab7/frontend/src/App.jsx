const b1 ={
  picUrl:"https://m.media-amazon.com/images/I/518+W2zr3BL._SL1360_.jpg",
  bname : "React Design Pattern ",
  price: 2523,
  quantity: 10,
  rating:4.3,
};

function Book(){
  return (
    <div>
      <img src ="https://m.media-amazon.com/images/I/518+W2zr3BL._SL1360_.jpg"  alt = "Design Pattern React JS"/>
      <h1>Lets us React</h1>
      <h2> Price: 23$</h2>
      <h3>Quantity:2</h3>
      <h2> Rating : 4.3/5</h2>
    </div>
  );
}
export default function App(){
  return(
    <> 
    <Book/>
    <h1>Hello React</h1>
    <Book/>
    <Book/>
    <Book/>
    </>
);
}
