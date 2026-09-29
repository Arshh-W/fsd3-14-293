const b1 ={
  picUrl:"https://m.media-amazon.com/images/I/518+W2zr3BL._SL1360_.jpg",
  bname : "React Design Pattern ",
  price: 2523,
  quantity: 10,
  rating:4.3,
};

const b2 ={
  picUrl:"https://m.media-amazon.com/images/I/71CDMyWkq0L._SL1360_.jpg",
  bname : "React Key Concepts ",
  price: 253,
  quantity: 2,
  rating:4.9,
};

function Book(props){
  console.log(props);
  return (
    <div>
      <img src ={props.book.picUrl}  alt = {props.book.bname}/>
      <h1>{props.book.name}</h1>
      <h2> Price: {props.book.price}$</h2>
      <h3>Quantity:{props.book.quantity}</h3>
      <h2> Rating : {props.book.quantity}/5</h2>
    </div>
  );
}
export default function App(){
  return(
    <> 
    <Book book={b1}/>
    <h1>Hello React</h1>
    <Book book={b2}/>
    <Book book={b1}/>
    <Book book={b2}/>
    </>
);
}
