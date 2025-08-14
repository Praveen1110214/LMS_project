import { useState } from "react";
import { BASE_URLFINE } from "../../services/api";
import '../../styles/addfinesform.css';

function AddFineForm() {
  const [form, setForm] = useState({
    transactionId: 0,
    paymentDate: "",
    fineAmount: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Convert number fields
    setForm({
      ...form,
      [name]: name === "fineAmount" || name === "transactionId" ? Number(value) : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      transaction: {
        transactoinId: form.transactionId,  // use correct key name as per your backend DTO
      },
      paymentDate: form.paymentDate,
      fineAmount: form.fineAmount,
    };

    try {
      const res = await fetch(`${BASE_URLFINE}/fine`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Failed to add fine.");
      }

      alert("Fine added successfully!");
      clearForm();
    } catch (error) {
      console.error(error);
      alert("Error adding fine.");
    }
  };

  const clearForm = () => {
    setForm({
      transactionId: 0,
      paymentDate: '',
      fineAmount: 0,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="add-fine-form-container">
      <h3>Add Fine</h3>

      <input
        name="transactionId"
        placeholder="Transaction ID"
        type="number"
        value={form.transactionId === 0 ? "":form.transactionId}
        onChange={handleChange}
        required
      />

      <input
        name="paymentDate"
        type="date"
        value={form.paymentDate}
        onChange={handleChange}
        required
      />

      <input
        name="fineAmount"
        placeholder="Fine Amount"
        type="number"
        value={form.fineAmount === 0 ? "":form.fineAmount}
        onChange={handleChange}
        required
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default AddFineForm;
