// A simple in-memory data store. In a real app this would be a database.
let books = [];
let nextId = 1;

function list() {
  return books;
}

function get(id) {
  return books.find((b) => b.id === id) || null;
}

function create({ title, author }) {
  const book = { id: nextId++, title, author };
  books.push(book);
  return book;
}

function update(id, { title, author }) {
  const book = get(id);
  if (!book) return null;
  book.title = title;
  book.author = author;
  return book;
}

function remove(id) {
  const before = books.length;
  books = books.filter((b) => b.id !== id);
  return books.length < before;
}

module.exports = { list, get, create, update, remove };
