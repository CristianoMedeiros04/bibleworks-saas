import Database from 'better-sqlite3';

const db = new Database('./storage/database.db');

const books = db.prepare('SELECT book_code, book_name FROM books ORDER BY book_id').all();

console.log(`Total de livros no banco: ${books.length}\n`);
console.log("Primeiros 20 livros:");
books.slice(0, 20).forEach((book, i) => {
  console.log(`${i+1}. "${book.book_name}" (${book.book_code})`);
});

db.close();
