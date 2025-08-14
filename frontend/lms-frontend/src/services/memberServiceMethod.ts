
import { Memberdata } from "../models/membersModel";
import {BASE_URL} from "./api";

// Get All members
const  MemberServiceMethod=()=>{
  const getAllMembers = async (): Promise<Memberdata.Member[]> => {
    const res = await fetch(`${BASE_URL}/all`);
    if (!res.ok) throw new Error("Failed to fetch members.");
    return res.json();
  };

 const getMemberById = async (id: number): Promise<Memberdata.Member> => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch member.");
    return res.json();
  };
  
  // Add new member
   const addMember = async (memberData: any): Promise<Memberdata.MemberContactInfo> => {
    const res = await fetch(`${BASE_URL}/member`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(memberData),
    });
    if (!res.ok) throw new Error("Failed to add member.");
    return res.json();
  };
  
  // Update member by ID
   const updateMember = async (id: number, memberData: any): Promise<Memberdata.MemberContactInfo> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(memberData),
    });
    if (!res.ok) throw new Error("Failed to update member.");
    return res.json();
  };
  
  // Delete member by ID
   const deleteMember = async (id: number): Promise<void> => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete member.");
  };

      return{
         getAllMembers,
        addMember,
        updateMember,
        deleteMember
      }

}

export default MemberServiceMethod;

