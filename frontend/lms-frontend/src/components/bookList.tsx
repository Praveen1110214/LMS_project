import { useEffect, useState } from "react";
import '../styles/booklist.css';
import { Book } from "../models/bookModel";
import BookServiceMethod from "../services/bookService";

function BooksList() {
  const [books, setBooks] = useState<Book.book[]>([]);
  const [editBookId, setEditBookId] = useState<number | null>(null);
  const [form, setForm] = useState({
    bookTitle: "",
    bookAuthor: "",
    category: "",
    totalCopies: 0,
    availableCopies: 0,
  });
  const [error, setError] = useState<string | null>(null);

  const { getAllBooks, updateBook, deleteBook } = BookServiceMethod();

  const fetchBooks = async () => {
    try {
      const res = await getAllBooks();
      setBooks(res);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch books.");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteBook(id);
      fetchBooks();
    } catch (err) {
      console.error(err);
      setError("Failed to delete book.");
    }
  };

  const handleEdit = (book: Book.book) => {
    setEditBookId(book.bookId);
    setForm({
      bookTitle: book.bookTitle,
      bookAuthor: book.bookAuthor,
      category: book.category,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "totalCopies" || name === "availableCopies" ? Number(value) : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editBookId === null) {
      alert("No book selected for editing.");
      return;
    }
    try {
      await updateBook(editBookId, form);
      alert("Book updated!");
      fetchBooks();
      setEditBookId(null);
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to update book.");
    }
  };

  const clearForm = () => {
    setForm({
      bookTitle: "",
      bookAuthor: "",
      category: "",
      totalCopies: 0,
      availableCopies: 0,
    });
  };

  return (
    <div className="books-container">
      <h2>Books List</h2>

      {editBookId && (
        <form onSubmit={handleSubmit} className="books-form">
          <h3>Edit Book ID: {editBookId}</h3>
          <input
            type="text"
            name="bookTitle"
            value={form.bookTitle}
            onChange={handleChange}
            placeholder="Book Title"
          />
          <input
            type="text"
            name="bookAuthor"
            value={form.bookAuthor}
            onChange={handleChange}
            placeholder="Author"
          />
          <input
            type="text"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
          />
          <input
            type="number"
            name="totalCopies"
            value={form.totalCopies}
            onChange={handleChange}
            placeholder="Total Copies"
          />
          <input
            type="number"
            name="availableCopies"
            value={form.availableCopies}
            onChange={handleChange}
            placeholder="Available Copies"
          />
          <button type="submit">Update</button>
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        </form>
      )}

      <table className="books-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Total Copies</th>
            <th>Available</th>
            <th>Created At</th>
            <th>Modified At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.bookId}>
              <td>{b.bookId}</td>
              <td>{b.bookTitle}</td>
              <td>{b.bookAuthor}</td>
              <td>{b.category}</td>
              <td>{b.totalCopies}</td>
              <td>{b.availableCopies}</td>
              <td>{b.createdAt}</td>
              <td>{b.modifiedAt}</td>
              <td>
                <button onClick={() => handleDelete(b.bookId)}>Delete</button>
                <button
                  onClick={() => handleEdit(b)}
                  style={{ marginLeft: "5px" }}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default BooksList;
