import { Staffs } from "../models/staffModel";
import { BASE_URLSTAFF } from "./api";

const StaffServiceMethod = () => {
  // Get all staff
  const getAllStaff = async (): Promise<Staffs.staff[]> => {
    const res = await fetch(`${BASE_URLSTAFF}/all`);
    if (!res.ok) throw new Error("Failed to fetch staff.");
    return res.json();
  };

  // Get single staff by ID
  const getStaffById = async (id: number): Promise<Staffs.staff> => {
    const res = await fetch(`${BASE_URLSTAFF}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch staff.");
    return res.json();
  };

  // Add new staff
  const addStaff = async (staffData: any): Promise<Staffs.staff> => {
    const res = await fetch(`${BASE_URLSTAFF}/staff`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(staffData),
    });
    if (!res.ok) throw new Error("Failed to add staff.");
    return res.json();
  };

  // Update staff by ID
  const updateStaff = async (id: number, staffData: any): Promise<Staffs.staff> => {
    const res = await fetch(`${BASE_URLSTAFF}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(staffData),
    });
    if (!res.ok) throw new Error("Failed to update staff.");
    return res.json();
  };

  // Delete staff by ID
  const deleteStaff = async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URLSTAFF}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete staff.");
  };

  return {
    getAllStaff,
    getStaffById,
    addStaff,
    updateStaff,
    deleteStaff,
  };
};

export default StaffServiceMethod;
