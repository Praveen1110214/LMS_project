import { useEffect, useState } from "react";
import { Fines } from "../models/fineModel";
import FineServiceMethod from "../services/fineService";
import '../styles/fineslist.css';

function FinesList() {
  const [fines, setFines] = useState<Fines.fine[]>([]);
  const [editFineId, setEditFineId] = useState<number | null>(null);
  const [form, setForm] = useState({
    paymentDate: "",
    fineAmount: 0,
  });
  const [error, setError] = useState<string | null>(null);

  const { getAllFines, updateFine, deleteFine } = FineServiceMethod();

  const fetchFines = async () => {
    try {
      const res = await getAllFines();
      setFines(res);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch fines.");
    }
  };

  useEffect(() => {
    fetchFines();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteFine(id);
      fetchFines();
    } catch (err) {
      console.error(err);
      setError("Failed to delete fine.");
    }
  };

  const handleEdit = (fine: Fines.fine) => {
    setEditFineId(fine.finesId);
    setForm({
      paymentDate: fine.paymentDate,
      fineAmount: fine.fineAmount,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "fineAmount" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editFineId === null) {
      alert("No fine selected for editing.");
      return;
    }
    try {
      await updateFine(editFineId, form);
      alert("Fine updated!");
      fetchFines();
      setEditFineId(null);
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to update fine.");
    }
  };

  const clearForm = () => {
    setForm({
      paymentDate: "",
      fineAmount: 0,
    });
  };

  return (
    <div className="fines-container">
      <h2>Fines List</h2>

      {editFineId && (
        <form onSubmit={handleSubmit} className="fines-form">
          <h3>Edit Fine ID: {editFineId}</h3>
          <input
            type="date"
            name="paymentDate"
            value={form.paymentDate}
            onChange={handleChange}
            placeholder="Payment Date"
          />
          <input
            type="number"
            name="fineAmount"
            value={form.fineAmount}
            onChange={handleChange}
            placeholder="Fine Amount"
          />
          <button type="submit">Update</button>
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        </form>
      )}

      <table className="fines-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Payment Date</th>
            <th>Fine Amount</th>
            <th>Created At</th>
            <th>Modified At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fines.map((f) => (
            <tr key={f.finesId}>
              <td>{f.finesId}</td>
              <td>{f.paymentDate}</td>
              <td>{f.fineAmount}</td>
              <td>{f.createdAt}</td>
              <td>{f.modifiedAt}</td>
              <td>
                <button onClick={() => handleDelete(f.finesId)}>Delete</button>
                <button onClick={() => handleEdit(f)} style={{ marginLeft: "5px" }}>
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

export default FinesList;
