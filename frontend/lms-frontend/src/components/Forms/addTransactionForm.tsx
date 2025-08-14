import { useEffect, useState } from "react";
import TransactionServiceMethod from "../../services/transactionService";
import BookServiceMethod from "../../services/bookService";
import MemberServiceMethod from "../../services/memberServiceMethod";
import { Memberdata } from "../../models/membersModel";
import { Book } from "../../models/bookModel";
import '../../styles/addtransactionform.css'

function AddTransactionForm() {
  const [form, setForm] = useState({
    issueDate: "",
    dueDate: "",
    returnDate: "",
    memberId: 0,
    bookId: 0,
  });

  const { addTransaction } = TransactionServiceMethod();
  const { getAllMembers } = MemberServiceMethod();
  const { getAllBooks } = BookServiceMethod();

  const [members, setMembers] = useState<Memberdata.Member[]>([]);
  const [books, setBooks] = useState<Book.book[]>([]);

  useEffect(() => {
    fetchMembers();
    fetchBooks();
  }, []);

  const fetchMembers = async () => {
    const res = await getAllMembers() as Memberdata.Member[];
    setMembers(res);
  };

  const fetchBooks = async () => {
    const res = await getAllBooks() as Book.book[];
    setBooks(res);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

   
    const payload = {
      member: { memberId: Number(form.memberId) },
      book: { bookId: Number(form.bookId) },
      issueDate: form.issueDate,
      dueDate: form.dueDate,
      returnDate: form.returnDate,
    };

    try {
      await addTransaction(payload);
      alert("Transaction added successfully!");
      clearForm();
    } catch (error) {
      console.error(error);
      alert("Failed to add transaction.");
    }
  };

  const clearForm = () => {
    setForm({
      issueDate: "",
      dueDate: "",
      returnDate: "",
      memberId: 0,
      bookId: 0,
    });
  };

  return (
  
    <form onSubmit={handleSubmit} className="add-transaction-form-container">
      <h3>Add Transaction</h3>

      <label>
        Issue Date:
        <input type="date" name="issueDate" value={form.issueDate} onChange={handleChange} required />
      </label>

      <label>
        Due Date:
        <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} required />
      </label>

      <label>
        Return Date:
        <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange} />
      </label>

      <label>
        Select Member:
        <select name="memberId" value={form.memberId} onChange={handleChange} required>
          <option value={0}>-- Select Member --</option>
          {members.map((m: any) => (
            <option key={m.memberId} value={m.memberId}>
              {m.memberName}
            </option>
          ))}
        </select>
      </label>

      <label>
        Select Book:
        <select name="bookId" value={form.bookId} onChange={handleChange} required>
          <option value={0}>-- Select Book --</option>
          {books.map((b: any) => (
            <option key={b.bookId} value={b.bookId}>
              {b.bookTitle}
            </option>
          ))}
        </select>
      </label>

      <button type="submit">Add Transaction</button>
    </form>
    
  );
}

export default AddTransactionForm;
