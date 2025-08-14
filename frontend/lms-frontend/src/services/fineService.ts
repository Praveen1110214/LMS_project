import { Fines } from "../models/fineModel";
import { BASE_URLFINE } from "./api";

const FineServiceMethod = () => {
  // Get all fines
  const getAllFines = async (): Promise<Fines.fine[]> => {
    const res = await fetch(`${BASE_URLFINE}/all`);
    if (!res.ok) throw new Error("Failed to fetch fines.");
    return res.json();
  };

  // Get single fine by ID
  const getFineById = async (id: number): Promise<Fines.fine> => {
    const res = await fetch(`${BASE_URLFINE}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch fine.");
    return res.json();
  };

  // Add new fine
  const addFine = async (fineData: any): Promise<Fines.fine> => {
    const res = await fetch(`${BASE_URLFINE}/fine`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fineData),
    });
    if (!res.ok) throw new Error("Failed to add fine.");
    return res.json();
  };

  // Update fine by ID
  const updateFine = async (id: number, fineData: any): Promise<Fines.fine> => {
    const res = await fetch(`${BASE_URLFINE}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(fineData),
    });
    if (!res.ok) throw new Error("Failed to update fine.");
    return res.json();
  };

  // Delete fine by ID
  const deleteFine = async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URLFINE}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete fine.");
  };

  return {
    getAllFines,
    getFineById,
    addFine,
    updateFine,
    deleteFine,
  };
};

export default FineServiceMethod;
