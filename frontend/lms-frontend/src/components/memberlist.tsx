import { useEffect, useState } from "react";

import { Memberdata } from "../models/membersModel";
import MemberServiceMethod from "../services/memberServiceMethod";

import '../styles/memberlist.css';

function MembersList() {
  const [members, setMembers] = useState<Memberdata.Member[]>([]);
  const [editMemberId, setEditMemberId] = useState<number | null>(null);
  const [form, setForm] = useState({
    memberEmail: "",
    phoneNumber: "",
    address: "",
    memberName: "",
    membershipDate: "",
  });
  const [error, setError] = useState<string | null>(null);

  const { getAllMembers, updateMember, deleteMember } = MemberServiceMethod();

  const fetchMembers = async () => {
    try {
      const res = await getAllMembers();
      setMembers(res);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch members.");
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      await deleteMember(id);
      fetchMembers();
    } catch (err) {
      console.error(err);
      setError("Failed to delete member.");

    }
  };

  const handleEdit = (member: Memberdata.Member) => {
    if (!member.contactInfo) {
      alert("This member has no contact info to edit.");
      return;
    }
    setEditMemberId(member.memberId);
    setForm({
      memberEmail: member.contactInfo.memberEmail,
      phoneNumber: member.contactInfo.phoneNumber,
      address: member.contactInfo.address,
      memberName: member.memberName,
      membershipDate: member.membershipDate,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editMemberId === null) {
      alert("No member selected for editing.");
      return;
    }
    try {
      // build data in required shape
      const payload = {
        memberEmail: form.memberEmail,
        phoneNumber: form.phoneNumber,
        address: form.address,
        members: {
          memberName: form.memberName,
          membershipDate: form.membershipDate,
        },
      };
      await updateMember(editMemberId, payload);
      alert("Member updated!");
      fetchMembers();
      setEditMemberId(null);
      clearForm();
    } catch (err) {
      console.error(err);
      setError("Failed to update member.");
    }
  };

  const clearForm = () => {
    setForm({
      memberEmail: "",
      phoneNumber: "",
      address: "",
      memberName: "",
      membershipDate: "",
    });
  };

  return (
    <div className="members-container">
      <h2>Members List</h2>

      {editMemberId && (
        <form onSubmit={handleSubmit} className="members-form">
          <h3>Edit Member ID: {editMemberId}</h3>
          <input
            type="text"
            name="memberName"
            value={form.memberName}
            onChange={handleChange}
            placeholder="Member Name"
          />
          <input
            type="date"
            name="membershipDate"
            value={form.membershipDate}
            onChange={handleChange}
          />
          <input
            type="email"
            name="memberEmail"
            value={form.memberEmail}
            onChange={handleChange}
            placeholder="Email"
          />
          <input
            type="text"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            placeholder="Phone"
          />
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
          />
          <button type="submit">Update</button>
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        </form>
      )}

      <table className="members-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Membership Date</th>
            <th>Operations</th>
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.memberId}>
              <td>{m.memberId}</td>
              <td>{m.memberName}</td>
              <td>{m.contactInfo?.memberEmail ?? "null"}</td>
              <td>{m.contactInfo?.phoneNumber ?? "null"}</td>
              <td>{m.contactInfo?.address ?? "null"}</td>
              <td>{m.membershipDate}</td>
              <td>
                <button onClick={() => handleDelete(m.memberId)}>Delete</button>
                <button
                  onClick={() => handleEdit(m)}
                  disabled={!m.contactInfo}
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

export default MembersList;
