import BookCard from "./BookCard";

function YouMayAlsoLike({ books, title = "You May Also Like", subtitle, onSelect, selectedBookId }) {
  return (
    <section className="recommendations-section" aria-labelledby="related-books-title">
      <div className="section-heading">
        <h2 id="related-books-title">{title}</h2>
        <p>{subtitle ?? "Books from the same genre picked for your next read."}</p>
      </div>

      {books.length === 0 ? (
        <p className="empty-state">
          We are curating more books in this genre. Check back soon.
        </p>
      ) : (
        <div className="recommendation-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelect={onSelect}
              selected={selectedBookId === book.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default YouMayAlsoLike;
