export default function Book({ book }) {
    return (
      <div className="book">
        <div className="book-cover">
          <img src={book.picUrl} alt={book.bname} />
        </div>
        <h3 className="book-title">{book.bname}</h3>
        <p className="book-price">Rs. {book.price}</p>
        <div className="book-meta">
          <span>{book.quantity} in stock</span>
          <span className="book-rating">★ {book.rating}</span>
        </div>
        <button type="button" className="buy-button">Buy now</button>
      </div>
    )
}