import { useState } from "react";
import {BASE_URL} from "../../services/api";
import '../../styles/addmemberform.css';

function AddMemberForm() {
  const [form, setForm] = useState({
        memberEmail: "",
        phoneNumber: "",
        address: "",
        members:{
            memberName: "",
            membershipDate: ""
        }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
  
    if (name === "memberName" || name === "membershipDate") {
      setForm({
        ...form,
        members: {
          ...form.members,
          [name]: value,
        },
      });
    } else {
      setForm({
        ...form,
        [name]: value,
      });
    }
  };
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      const res = await fetch(`${BASE_URL}/member`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });
  
      if (!res.ok) {
        throw new Error("Failed to add member.");
      }
  
      alert("Member added!");
    } catch (error) {
      console.error(error);
      alert("Error adding member.");
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="add-form-container">
      <h3>Add Member</h3>
      <input name="memberName" placeholder="Name" onChange={handleChange} required />
      <input name="memberEmail" placeholder="Email" type="email" onChange={handleChange} required />
      <input name="phoneNumber" placeholder="Phone" type="tel" pattern="[0-9]{10}" onChange={handleChange} required />
      <input name="address" placeholder="Address" onChange={handleChange} />
      <input name="membershipDate" type="date" onChange={handleChange} required />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddMemberForm;