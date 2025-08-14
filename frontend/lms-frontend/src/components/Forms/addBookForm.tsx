import { useState } from "react";
import { BASE_URLBOOK } from "../../services/api";
import '../../styles/addbookform.css';

function AddBookForm() {
  const [form, setForm] = useState({
    bookTitle: "",
    bookAuthor: "",
    category: "",
    totalCopies: 0,
    availableCopies: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // For number fields, convert to number
    setForm({
      ...form,
      [name]: name === "totalCopies" || name === "availableCopies" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${BASE_URLBOOK}/book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to add book.");
      }

      alert("Book added successfully!");
    } catch (error) {
      console.error(error);
      alert("Error adding book.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-book-form-container">
      <h3>Add Book</h3>
      <input
        name="bookTitle"
        placeholder="Title"
        value={form.bookTitle}
        onChange={handleChange}
        required
      />
      <input
        name="bookAuthor"
        placeholder="Author"
        value={form.bookAuthor}
        onChange={handleChange}
        required
      />
      <input
        name="category"
        placeholder="Category"
        value={form.category}
        onChange={handleChange}
        required
      />
      <input
        name="totalCopies"
        placeholder="Total Copies"
        type="number"
        value={form.totalCopies === 0 ? '' : form.totalCopies }
        onChange={handleChange}
        required
      />
      <input
        name="availableCopies"
        placeholder="Available Copies"
        type="number"
        value={form.availableCopies === 0 ? '':form.availableCopies}
        onChange={handleChange}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddBookForm;
