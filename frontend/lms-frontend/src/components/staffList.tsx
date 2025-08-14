import { useEffect, useState } from "react";
import { Staffs } from "../models/staffModel";
import StaffServiceMethod from "../services/staffService";
import '../styles/stafflist.css';

function StaffList() {
  const [staffs, setStaffs] = useState<Staffs.staff[]>([]);
  const [editStaffId, setEditStaffId] = useState<number | null>(null);
  const [form, setForm] = useState({
    staffName: "",
    staffEmail: "",
    role: "",
    joinDate: "",
  });
  const [error, setError] = useState<string | null>(null);

  const { getAllStaff, updateStaff, deleteStaff } = StaffServiceMethod();

  const fetchStaffs = async () => {
    try {
      const res = await getAllStaff();
      setStaffs(res);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch staff.");
    }
  };

  useEffect(() => {
    fetchStaffs();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteStaff(id);
      fetchStaffs();
    } catch (err) {
      console.error(err);
      setError("Failed to delete staff.");
    }
  };

  const handleEdit = (staff: Staffs.staff) => {
    setEditStaffId(staff.staffId);
    setForm({
      staffName: staff.staffName,
      staffEmail: staff.staffEmail,
      role: staff.role,
      joinDate: staff.joinDate,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editStaffId === null) {
      alert("No staff selected for editing.");
      return;
    }
    try {
      await updateStaff(editStaffId, form);
      alert("Staff updated!");
      fetchStaffs();
      setEditStaffId(null);
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to update staff.");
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
    <div className="staff-container">
      <h2>Staff List</h2>

      {editStaffId && (
        <form onSubmit={handleSubmit} className="staff-form">
          <h3>Edit Staff ID: {editStaffId}</h3>
          <input
            type="text"
            name="staffName"
            value={form.staffName}
            onChange={handleChange}
            placeholder="Staff Name"
          />
          <input
            type="text"
            name="staffEmail"
            value={form.staffEmail}
            onChange={handleChange}
            placeholder="Email"
          />
          <input
            type="text"
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Role"
          />
          <input
            type="date"
            name="joinDate"
            value={form.joinDate}
            onChange={handleChange}
            placeholder="Join Date"
          />
          <button type="submit">Update</button>
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        </form>
      )}

      <table className="staff-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Join Date</th>
            <th>Created At</th>
            <th>Modified At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {staffs.map((s) => (
            <tr key={s.staffId}>
              <td>{s.staffId}</td>
              <td>{s.staffName}</td>
              <td>{s.staffEmail}</td>
              <td>{s.role}</td>
              <td>{s.joinDate}</td>
              <td>{s.createdAt}</td>
              <td>{s.modifiedAt}</td>
              <td>
                <button onClick={() => handleDelete(s.staffId)}>Delete</button>
                <button
                  onClick={() => handleEdit(s)}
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

export default StaffList;
