

export namespace Memberdata{

  export interface Member {
    memberId: number;
    memberName: string;
    membershipDate: string;
    createdAt: string;
    modifiedAt: string;
    contactInfo: MemberContactInfo;
  }
  
  export interface MemberContactInfo {
    contactId: number;
    memberEmail: string;
    phoneNumber: string;
    address: string;
  }

} 
