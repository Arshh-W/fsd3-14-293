import Book from "./components/Book";
import Pen from "./components/Pen";
import Fruit from "./components/Fruit";
import {b1, b2} from "./data/books";
import {p1, p2} from "./data/pens";
import "./App.css";

// const b1 = {
//   picUrl: "https://m.media-amazon.com/images/I/81t9cbIICUL._AC_UL480_FMwebp_QL65_.jpg",
//   bname: "React Designing Pattern",
//   price: 1099,
//   quantity: 7,
//   rating: 4.8,
// };

// const b2 = {
//   picUrl: "https://m.media-amazon.com/images/I/71ATEbKrGeL._AC_UY327_FMwebp_QL65_.jpg",
//   bname: "React Key Concepts",
//   price: 2588,
//   quantity: 9,
//   rating: 4.6,
// };

// const p1 = {
//   picUrl: "https://m.media-amazon.com/images/I/51vhSCJlpnL._SX522_.jpg",
//   company: "MontBlane",
//   price: 11050,
// };

// const p2 = {
//   picUrl: "https://m.media-amazon.com/images/I/61LcfXrT4kL._SX522_.jpg",
//   company: "Pierre Cardin",
//   price: 570,
// };

export default function App() {
  return (
    <main className="storefront">
      <header className="store-header">
        <p className="store-kicker">THE CURATED SHELF</p>
        <h1>Online Book Store</h1>
        <p className="store-intro">Good reads, fine writing, and a little something fresh.</p>
      </header>

      <section className="collection collection-books" aria-labelledby="books-title">
        <div className="collection-heading">
          <p className="collection-kicker">01 / STORIES & IDEAS</p>
          <h2 id="books-title">Books</h2>
        </div>
        <div className="product-grid">
          <Book book={b1}/>
          <Book book={b2}/>
          <Book book={b1}/>
          <Book book={b2}/>
        </div>
      </section>

      <section className="collection collection-pens" aria-labelledby="pens-title">
        <div className="collection-heading">
          <p className="collection-kicker">02 / TOOLS FOR THOUGHT</p>
          <h2 id="pens-title">Writing instruments</h2>
        </div>
        <div className="product-grid pen-grid">
          <Pen pen={p1}/>
          <Pen pen={p2}/>
        </div>
      </section>

      <section className="collection collection-fruit" aria-labelledby="fruit-title">
        <div className="collection-heading">
          <p className="collection-kicker">03 / THE FRESH PICK</p>
          <h2 id="fruit-title">Fruit & veg</h2>
        </div>
        <Fruit/>
      </section>
    </main>
  )
}