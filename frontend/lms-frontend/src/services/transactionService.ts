import { Transactions } from "../models/transactionModel";
import { BASE_URLTRANSACTION } from "./api";

const TransactionServiceMethod = () => {
  // Get all transactions
  const getAllTransactions = async (): Promise<Transactions.transaction[]> => {
    const res = await fetch(`${BASE_URLTRANSACTION}/all`);
    if (!res.ok) throw new Error("Failed to fetch transactions.");
    return res.json();
  };

  // Get single transaction by ID
  const getTransactionById = async (id: number): Promise<Transactions.transaction> => {
    const res = await fetch(`${BASE_URLTRANSACTION}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch transaction.");
    return res.json();
  };

  // Add new transaction
  const addTransaction = async (transactionData: any): Promise<Transactions.transaction> => {
    const res = await fetch(`${BASE_URLTRANSACTION}/create-transaction`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transactionData),
    });
    if (!res.ok) throw new Error("Failed to add transaction.");
    return res.json();
  };

  // Update transaction by ID
  const updateTransaction = async (id: number, transactionData: any): Promise<Transactions.transaction> => {
    const res = await fetch(`${BASE_URLTRANSACTION}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(transactionData),
    });
    if (!res.ok) throw new Error("Failed to update transaction.");
    return res.json();
  };

  // Delete transaction by ID
  const deleteTransaction = async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URLTRANSACTION}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete transaction.");
  };

  return {
    getAllTransactions,
    getTransactionById,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  };
};

export default TransactionServiceMethod;
