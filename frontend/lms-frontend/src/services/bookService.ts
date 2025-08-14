import { Book } from "../models/bookModel";
import { BASE_URLBOOK } from "./api";

const BookServiceMethod = () => {
  // Get all books
  const getAllBooks = async (): Promise<Book.book[]> => {
    const res = await fetch(`${BASE_URLBOOK}/all`);
    if (!res.ok) throw new Error("Failed to fetch books.");
    return res.json();
  };

  // Get single book by ID
  const getBookById = async (id: number): Promise<Book.book> => {
    const res = await fetch(`${BASE_URLBOOK}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch book.");
    return res.json();
  };

  // Add new book
  const addBook = async (bookData: any): Promise<Book.book> => {
    const res = await fetch(`${BASE_URLBOOK}/book`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookData),
    });
    if (!res.ok) throw new Error("Failed to add book.");
    return res.json();
  };

  // Update book by ID
  const updateBook = async (id: number, bookData: any): Promise<Book.book> => {
    const res = await fetch(`${BASE_URLBOOK}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookData),
    });
    if (!res.ok) throw new Error("Failed to update book.");
    return res.json();
  };

  // Delete book by ID
  const deleteBook = async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URLBOOK}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete book.");
  };

  return {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook,
  };
};

export default BookServiceMethod;
