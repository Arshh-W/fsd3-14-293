export default function Book({ book }) {
    return (
      <article className="min-w-0 box-border rounded-md border border-[rgba(32,42,36,0.12)] bg-[#fffefa] p-[11px] shadow-[0_4px_12px_rgba(32,42,36,0.045)] transition duration-[180ms] ease-in-out hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(32,42,36,0.1)] sm:p-4">
        <div className="grid h-[170px] place-items-center overflow-hidden rounded bg-[#f2eee5] sm:h-[210px]">
          <img className="h-full w-full object-contain" src={book.picUrl} alt={book.bname} />
        </div>
        <h3 className="mb-2 mt-4 min-h-[2.6em] font-[Georgia,'Times_New_Roman',serif] text-[17px] font-semibold leading-[1.3] text-[#202a24]">{book.bname}</h3>
        <p className="m-0 text-base font-bold text-[#315b45]">Rs. {book.price}</p>
        <div className="mb-4 mt-3 flex justify-between gap-2 text-xs text-[#69736c]">
          <span>{book.quantity} in stock</span>
          <span className="font-bold text-[#a65e21]">★ {book.rating}</span>
        </div>
        <button type="button" className="min-h-10 w-full cursor-pointer rounded border-0 bg-[#315b45] font-semibold text-[13px] leading-none text-white transition-colors hover:bg-[#234632] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#a5c5ad]">Buy now</button>
      </article>
    )
}