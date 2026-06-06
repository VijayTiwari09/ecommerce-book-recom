import { Link, useParams } from "react-router-dom";
import YouMayAlsoLike from "../components/YouMayAlsoLike";
import { books } from "../data/books";
import { getRelatedBooks } from "../utils/recommendations";

function ProductDetailPage() {
  const { id } = useParams();
  const currentBook = books.find((book) => book.id === id);

  if (!currentBook) {
    return (
      <section className="not-found">
        <h1>Book not found</h1>
        <p>The title you are looking for is not available right now.</p>
        <Link to="/" className="cta-button">
          Back to home
        </Link>
      </section>
    );
  }

  const relatedBooks = getRelatedBooks(books, currentBook.id, 4);

  return (
    <section className="product-page">
      <article className="product-hero">
        <img
          className="product-hero__cover"
          src={currentBook.cover}
          alt={`Cover of ${currentBook.title}`}
        />
        <div className="product-hero__content">
          <span className="genre-chip">{currentBook.genre}</span>
          <h1>{currentBook.title}</h1>
          <p className="product-hero__author">by {currentBook.author}</p>
          <p className="product-hero__description">{currentBook.description}</p>
          <div className="product-hero__meta">
            <p className="product-price">${currentBook.price.toFixed(2)}</p>
            <p className="product-rating">{currentBook.rating.toFixed(1)} / 5 rating</p>
          </div>
          <div className="product-hero__actions">
            <button type="button" className="cta-button">
              Add to cart
            </button>
            <Link to="/" className="text-link">
              Continue browsing
            </Link>
          </div>
        </div>
      </article>

      <YouMayAlsoLike books={relatedBooks} />
    </section>
  );
}

export default ProductDetailPage;
