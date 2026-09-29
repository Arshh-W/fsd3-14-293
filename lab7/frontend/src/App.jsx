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
      <img src ={b1.picUrl}  alt = {b1.bname}/>
      <h1>{b1.name}</h1>
      <h2> Price: {b1.price}$</h2>
      <h3>Quantity:{b1.quantity}</h3>
      <h2> Rating : {b1.quantity}/5</h2>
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
