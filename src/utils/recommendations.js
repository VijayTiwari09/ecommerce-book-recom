export function getRelatedBooks(allBooks, currentBookId, limit = 4) {
  const currentBook = allBooks.find((book) => book.id === currentBookId);

  if (!currentBook) {
    return [];
  }

  return allBooks
    .filter((book) => book.genre === currentBook.genre && book.id !== currentBookId)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
