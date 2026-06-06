import { Link } from "react-router-dom";

function BookCard({ book, onSelect, selected = false }) {
  return (
    <article className={`book-card ${selected ? "book-card--selected" : ""}`}>
      <img
        className="book-card__cover"
        src={book.cover}
        alt={`Cover of ${book.title}`}
        loading="lazy"
      />
      <div className="book-card__content">
        <span className="genre-chip">{book.genre}</span>
        <h3 className="book-card__title">{book.title}</h3>
        <p className="book-card__author">by {book.author}</p>
        <div className="book-card__meta">
          <span className="book-card__price">${book.price.toFixed(2)}</span>
          <span className="book-card__rating">{book.rating.toFixed(1)} / 5</span>
        </div>
        <div className="book-card__actions">
          {onSelect ? (
            <button type="button" className="book-card__select" onClick={() => onSelect(book.id)}>
              Use for recommendations
            </button>
          ) : null}
          <Link to={`/books/${book.id}`} className="book-card__link">
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
