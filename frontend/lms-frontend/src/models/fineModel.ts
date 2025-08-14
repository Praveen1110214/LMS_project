export namespace Fines{
    export interface fine{
        finesId: number,
        paymentDate: string,
        fineAmount: number,
        createdAt: string,
        modifiedAt:string
    }
    export interface addFine{
        
     transaction:{
             transactoinId:number
    },
        paymentDate: string,
        fineAmount: number
        
    }
}