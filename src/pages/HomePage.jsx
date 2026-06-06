import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import BookCard from "../components/BookCard";
import YouMayAlsoLike from "../components/YouMayAlsoLike";
import { books } from "../data/books";
import { getRelatedBooks } from "../utils/recommendations";

const featuredBooks = [...books].sort((a, b) => b.rating - a.rating).slice(0, 6);
const genres = [...new Set(books.map((book) => book.genre))].sort();

function HomePage() {
  const defaultGenre = genres.includes("Comedy") ? "Comedy" : genres[0];
  const [selectedGenre, setSelectedGenre] = useState(defaultGenre);
  const [searchTerm, setSearchTerm] = useState("");
  const [engineMode, setEngineMode] = useState("Balanced");
  const [rankingMode, setRankingMode] = useState("Hybrid");
  const [signalWindow, setSignalWindow] = useState("7d");
  const [confidenceThreshold, setConfidenceThreshold] = useState(72);
  const recommendationSectionRef = useRef(null);

  const booksInGenre = useMemo(
    () => books.filter((book) => book.genre === selectedGenre),
    [selectedGenre]
  );

  const [selectedBookId, setSelectedBookId] = useState("");

  useEffect(() => {
    if (!selectedBookId || !booksInGenre.some((book) => book.id === selectedBookId)) {
      setSelectedBookId(booksInGenre[0]?.id ?? "");
    }
  }, [booksInGenre, selectedBookId]);

  const selectedBook = useMemo(
    () => books.find((book) => book.id === selectedBookId),
    [selectedBookId]
  );

  const suggestedBooks = useMemo(
    () => (selectedBook ? getRelatedBooks(books, selectedBook.id, 4) : []),
    [selectedBook]
  );

  const searchResults = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return books.filter((book) => book.title.toLowerCase().includes(normalizedQuery));
  }, [searchTerm]);

  const avgRating = useMemo(
    () => (books.reduce((acc, book) => acc + book.rating, 0) / books.length).toFixed(2),
    []
  );

  const engineConfidence = selectedBook
    ? Math.min(99, Math.round(selectedBook.rating * 20 + suggestedBooks.length))
    : 0;

  const genreCoverage = Math.round((booksInGenre.length / books.length) * 100);
  const searchCoverage = searchTerm.trim()
    ? Math.round((searchResults.length / books.length) * 100)
    : 0;
  const projectedPool = Math.max(
    4,
    Math.min(12, Math.round((confidenceThreshold / 100) * booksInGenre.length + 2))
  );

  const handleSelectBook = (bookId, options = {}) => {
    const targetBook = books.find((book) => book.id === bookId);
    if (!targetBook) {
      return;
    }

    setSelectedGenre(targetBook.genre);
    setSelectedBookId(bookId);

    if (options.scrollToRecommendations) {
      setTimeout(() => {
        recommendationSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, 60);
    }
  };

  return (
    <section className="home-page" id="home">
      <div className="hero-banner">
        <p className="hero-banner__kicker">BookWorld Originals</p>
        <h1>{featuredBooks[0].title}</h1>
        <p>
          {featuredBooks[0].description} Pick any title below and BookWorld instantly recommends
          4 more from the same genre.
        </p>
        <div className="hero-banner__actions">
          <Link to={`/books/${featuredBooks[0].id}`} className="cta-button">
            Read details
          </Link>
          <button
            type="button"
            className="ghost-button"
            onClick={() =>
              handleSelectBook(featuredBooks[0].id, {
                scrollToRecommendations: true
              })
            }
          >
            Use for recommendations
          </button>
        </div>
      </div>

      <section className="command-center" aria-label="Recommendation engine insights">
        <article className="insight-card insight-card--primary">
          <p className="insight-card__label">Engine Confidence</p>
          <p className="insight-card__value">{engineConfidence}%</p>
          <p className="insight-card__meta">Real-time same-genre recommendation precision</p>
        </article>
        <article className="insight-card">
          <p className="insight-card__label">Catalog Scope</p>
          <p className="insight-card__value">{books.length}</p>
          <p className="insight-card__meta">Books indexed across {genres.length} genres</p>
        </article>
        <article className="insight-card">
          <p className="insight-card__label">Average Rating</p>
          <p className="insight-card__value">{avgRating}</p>
          <p className="insight-card__meta">Aggregated quality signal from all titles</p>
        </article>
        <article className="insight-card">
          <p className="insight-card__label">Genre Distribution</p>
          <p className="insight-card__value">{genreCoverage}%</p>
          <p className="insight-card__meta">{selectedGenre} contribution in recommendation pool</p>
        </article>
      </section>

      <section className="pipeline-board">
        <div className="pipeline-step">
          <p className="pipeline-step__title">Signal Intake</p>
          <p className="pipeline-step__meta">Query: {searchTerm.trim() || "No active search"}</p>
        </div>
        <div className="pipeline-step">
          <p className="pipeline-step__title">Genre Resolver</p>
          <p className="pipeline-step__meta">Selected genre: {selectedGenre}</p>
        </div>
        <div className="pipeline-step">
          <p className="pipeline-step__title">Book Match Layer</p>
          <p className="pipeline-step__meta">
            {selectedBook ? selectedBook.title : "Waiting for selection"}
          </p>
        </div>
        <div className="pipeline-step">
          <p className="pipeline-step__title">Recommendation Output</p>
          <p className="pipeline-step__meta">{suggestedBooks.length} books generated</p>
        </div>
      </section>

      <section className="control-deck" aria-label="Recommendation controls">
        <div className="section-heading">
          <h2>Recommendation Control Deck</h2>
          <p>Advanced tuning panel for visual complexity. Core logic remains lightweight.</p>
        </div>

        <div className="control-grid">
          <article className="control-card">
            <p className="control-card__label">Engine Mode</p>
            <div className="control-pill-row">
              {["Balanced", "Discovery", "Precision"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`control-pill ${engineMode === mode ? "control-pill--active" : ""}`}
                  onClick={() => setEngineMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </article>

          <article className="control-card">
            <p className="control-card__label">Ranking Strategy</p>
            <div className="control-pill-row">
              {["Hybrid", "Rating", "Freshness"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`control-pill ${rankingMode === mode ? "control-pill--active" : ""}`}
                  onClick={() => setRankingMode(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>
          </article>

          <article className="control-card">
            <p className="control-card__label">Signal Window</p>
            <div className="control-pill-row">
              {["24h", "7d", "30d"].map((window) => (
                <button
                  key={window}
                  type="button"
                  className={`control-pill ${signalWindow === window ? "control-pill--active" : ""}`}
                  onClick={() => setSignalWindow(window)}
                >
                  {window}
                </button>
              ))}
            </div>
          </article>

          <article className="control-card control-card--slider">
            <p className="control-card__label">Confidence Threshold</p>
            <input
              type="range"
              min="40"
              max="95"
              value={confidenceThreshold}
              onChange={(event) => setConfidenceThreshold(Number(event.target.value))}
              className="confidence-slider"
              aria-label="Confidence threshold"
            />
            <p className="control-card__meta">{confidenceThreshold}% threshold</p>
          </article>
        </div>

        <div className="system-badges">
          <span className="system-badge">Mode: {engineMode}</span>
          <span className="system-badge">Ranking: {rankingMode}</span>
          <span className="system-badge">Window: {signalWindow}</span>
          <span className="system-badge">Projected Pool: {projectedPool}</span>
        </div>
      </section>

      <section className="search-panel">
        <label htmlFor="book-search" className="search-panel__label">
          Search by book name
        </label>
        <input
          id="book-search"
          className="search-input"
          type="search"
          placeholder="Search books like comedy, mystery, sci-fi..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </section>

      {searchTerm.trim() ? (
        <section>
          <div className="section-heading">
            <h2>Search Results</h2>
            <p>
              Choose a book and get recommendations from the same genre. Search coverage:{" "}
              {searchCoverage}% of catalog.
            </p>
          </div>
          <div className="recommendation-grid">
            {searchResults.length === 0 ? (
              <p className="empty-state">No books found for this name. Try another keyword.</p>
            ) : (
              searchResults.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onSelect={handleSelectBook}
                  selected={selectedBookId === book.id}
                />
              ))
            )}
          </div>
        </section>
      ) : null}

      <section className="genre-picker" id="genres">
        <div className="section-heading">
          <h2>Browse by Genre</h2>
          <p>Explore genre shelves. Pick any title to drive same-genre recommendations.</p>
        </div>
        <div className="genre-tabs">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              className={`genre-tab ${selectedGenre === genre ? "genre-tab--active" : ""}`}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>
        <div className="rail-grid">
          {booksInGenre.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelect={handleSelectBook}
              selected={selectedBookId === book.id}
            />
          ))}
        </div>
      </section>

      {selectedBook ? (
        <section className="picked-panel" ref={recommendationSectionRef}>
          <div className="section-heading">
            <h2>Selected: {selectedBook.title}</h2>
            <p>
              Genre: {selectedBook.genre}. You are now getting recommendations from this same
              genre.
            </p>
          </div>
          <YouMayAlsoLike
            books={suggestedBooks}
            onSelect={handleSelectBook}
            selectedBookId={selectedBookId}
            title={`More ${selectedBook.genre} books`}
            subtitle={`Engine ${engineMode} | ${rankingMode} ranking | ${signalWindow} window. Showing 4 same-genre recommendations.`}
          />
        </section>
      ) : null}

      <section id="new-popular">
        <div className="section-heading">
          <h2>Top Picks</h2>
          <p>Popular books across all genres.</p>
        </div>
        <div className="rail-grid rail-grid--top-picks">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} onSelect={handleSelectBook} />
          ))}
        </div>
      </section>

      {genres.map((genre) => (
        <section key={genre}>
          <div className="section-heading">
            <h2>{genre}</h2>
            <p>Continue exploring this genre.</p>
          </div>
          <div className="rail-grid">
            {books
              .filter((book) => book.genre === genre)
              .slice(0, 6)
              .map((book) => (
                <BookCard key={book.id} book={book} onSelect={handleSelectBook} />
              ))}
          </div>
        </section>
      ))}
    </section>
  );
}

export default HomePage;
