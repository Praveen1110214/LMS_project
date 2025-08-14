export namespace Transactions{
    export interface transaction{
        transactoinId: number,
        issueDate: string,
        dueDate: string,
        returnDate: string,
        createdAt: string,
        modifiedAt: string,
        fines:fines
    }
    export interface fines{
        finesId: number,
        paymentDate: string,
        fineAmount: string,
        createdAt: string,
        modifiedAt: string
    }
}