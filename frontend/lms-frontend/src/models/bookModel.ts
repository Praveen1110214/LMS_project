export namespace Book{

    export interface book{
        bookId: number,
        bookTitle: string,
        bookAuthor: string,
        category: string,
        totalCopies: number,
        availableCopies: number,
        createdAt:string,
        modifiedAt: string,
        tranactions: transactions[]
    }

    interface transactions {
        transactoinId: number,
        issueDate:string,
        dueDate: string,
        returnDate: string,
        createdAt: string,
        modifiedAt: string,
        fines: fines
    }

    interface fines {
        finesId: number,
        paymentDate: string,
        fineAmount: number,
        createdAt: string,
        modifiedAt: string
    }
}