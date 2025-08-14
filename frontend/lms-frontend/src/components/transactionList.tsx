import { useEffect, useState } from "react";
import { Transactions } from "../models/transactionModel";
import TransactionServiceMethod from "../services/transactionService";
import '../styles/transactionlist.css';

function TransactionsList() {
  const [transactions, setTransactions] = useState<Transactions.transaction[]>([]);
  const [editTransactionId, setEditTransactionId] = useState<number | null>(null);
  const [form, setForm] = useState({
    issueDate: "",
    dueDate: "",
    returnDate: "",
  });
  const [error, setError] = useState<string | null>(null);

  const { getAllTransactions, updateTransaction, deleteTransaction } = TransactionServiceMethod();

  const fetchTransactions = async () => {
    try {
      const res = await getAllTransactions();
      setTransactions(res);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch transactions.");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteTransaction(id);
      fetchTransactions();
    } catch (err) {
      console.error(err);
      setError("Failed to delete transaction.");
    }
  };

  const handleEdit = (transaction: Transactions.transaction) => {
    setEditTransactionId(transaction.transactoinId);
    setForm({
      issueDate: transaction.issueDate,
      dueDate: transaction.dueDate,
      returnDate: transaction.returnDate,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editTransactionId === null) {
      alert("No transaction selected for editing.");
      return;
    }
    try {
      await updateTransaction(editTransactionId, form);
      alert("Transaction updated!");
      fetchTransactions();
      setEditTransactionId(null);
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to update transaction.");
    }
  };

  const clearForm = () => {
    setForm({
      issueDate: "",
      dueDate: "",
      returnDate: "",
    });
  };

  return (
    <div className="transactions-container">
      <h2>Transactions List</h2>

      {editTransactionId && (
        <form onSubmit={handleSubmit} className="transactions-form">
          <h3>Edit Transaction ID: {editTransactionId}</h3>
          <input
            type="date"
            name="issueDate"
            value={form.issueDate}
            onChange={handleChange}
            placeholder="Issue Date"
          />
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            placeholder="Due Date"
          />
          <input
            type="date"
            name="returnDate"
            value={form.returnDate}
            onChange={handleChange}
            placeholder="Return Date"
          />
          <button type="submit">Update</button>
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        </form>
      )}

      <table className="transactions-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Issue Date</th>
            <th>Due Date</th>
            <th>Return Date</th>
            <th>Created At</th>
            <th>Modified At</th>
            <th>Fine Amount</th>
            <th>Fine Payment Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.transactoinId}>
              <td>{t.transactoinId}</td>
              <td>{t.issueDate}</td>
              <td>{t.dueDate}</td>
              <td>{t.returnDate}</td>
              <td>{t.createdAt}</td>
              <td>{t.modifiedAt}</td>
              <td>{t.fines?.fineAmount || "N/A"}</td>
              <td>{t.fines?.paymentDate || "N/A"}</td>
              <td>
                <button onClick={() => handleDelete(t.transactoinId)}>Delete</button>
                <button onClick={() => handleEdit(t)} style={{ marginLeft: "5px" }}>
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

export default TransactionsList;
