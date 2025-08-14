import { useState } from "react";
import StaffServiceMethod from "../../services/staffService";
import '../../styles/addstaffform.css';

function AddStaffForm() {
  const [form, setForm] = useState({
    staffName: "",
    staffEmail: "",
    role: "",
    joinDate: "",
  });

  const [error, setError] = useState<string | null>(null);

  const { addStaff } = StaffServiceMethod();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addStaff(form);
      alert("Staff added successfully!");
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to add staff.");
    }
  };

  const clearForm = () => {
    setForm({
      staffName: "",
      staffEmail: "",
      role: "",
      joinDate: "",
    });
  };

  return (
    <div className="add-staff-form-container">
      <h3>Add Staff</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="staffName"
          value={form.staffName}
          onChange={handleChange}
          placeholder="Staff Name"
          required
        />
        <input
          type="email"
          name="staffEmail"
          value={form.staffEmail}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          placeholder="Role"
          required
        />
        <input
          type="date"
          name="joinDate"
          value={form.joinDate}
          onChange={handleChange}
          placeholder="Join Date"
          required
        />
        <button type="submit">Add</button>
        <button type="button" onClick={clearForm}>
          Clear
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default AddStaffForm;
