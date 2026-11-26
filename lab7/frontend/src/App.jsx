import Book from "./components/Book";
import Pen from "./components/Pen";
import Fruit from "./components/Fruit";
import {b1, b2} from "./data/books";
import {p1, p2} from "./data/pens";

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
    <main className="mx-auto w-full max-w-[1120px] px-4 pb-9 text-left text-[#202a24] sm:px-7 sm:pb-16">
      <header className="border-b border-[#d9ded7] py-10 sm:py-[58px] sm:pb-11">
        <p className="m-0 text-[11px] font-bold uppercase leading-[1.3] tracking-[1.4px] text-[#315b45]">THE CURATED SHELF</p>
        <h1 className="mb-2 mt-2 font-[Georgia,'Times_New_Roman',serif] text-[34px] font-bold leading-[1.08] tracking-normal text-[#202a24] sm:text-[42px]">
          Online Book Store
        </h1>
        <p className="m-0 text-[15px] text-[#69736c]">Good reads, fine writing, and a little something fresh.</p>
      </header>

      <section className="mt-[18px] rounded-lg border border-[#d9ded7] bg-[#f6f2e9] p-4 sm:mt-7 sm:p-[26px]" aria-labelledby="books-title">
        <div className="mb-5 flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="m-0 text-[11px] font-bold uppercase leading-[1.3] tracking-[1.4px] text-[#315b45]">01 / STORIES & IDEAS</p>
          <h2 id="books-title" className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[25px] font-semibold leading-[1.2] text-[#202a24]">Books</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,145px),1fr))] gap-[10px] sm:grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] sm:gap-4">
          <Book book={b1}/>
          <Book book={b2}/>
          <Book book={b1}/>
          <Book book={b2}/>
        </div>
      </section>

      <section className="mt-[18px] rounded-lg border border-[#d9ded7] bg-[#eaf1ed] p-4 sm:mt-7 sm:p-[26px]" aria-labelledby="pens-title">
        <div className="mb-5 flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="m-0 text-[11px] font-bold uppercase leading-[1.3] tracking-[1.4px] text-[#315b45]">02 / TOOLS FOR THOUGHT</p>
          <h2 id="pens-title" className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[25px] font-semibold leading-[1.2] text-[#202a24]">Writing instruments</h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,145px),1fr))] gap-[10px] sm:grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] sm:gap-4">
          <Pen pen={p1}/>
          <Pen pen={p2}/>
        </div>
      </section>

      <section className="mt-[18px] rounded-lg border border-[#d9ded7] bg-[#f2f4e8] p-4 sm:mt-7 sm:p-[26px]" aria-labelledby="fruit-title">
        <div className="mb-5 flex flex-col items-start gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <p className="m-0 text-[11px] font-bold uppercase leading-[1.3] tracking-[1.4px] text-[#315b45]">03 / THE FRESH PICK</p>
          <h2 id="fruit-title" className="m-0 font-[Georgia,'Times_New_Roman',serif] text-[25px] font-semibold leading-[1.2] text-[#202a24]">Fruit & veg</h2>
        </div>
        <Fruit/>
      </section>
    </main>
  )
}