package com.example.Library_Management_System.LMS_Service;
import com.example.Library_Management_System.LMS_Service.TransactionsService;
import com.example.Library_Management_System.LMS_Model.Transactions;
import com.example.Library_Management_System.LMS_Repository.TransactionsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class TransactionsService {

    @Autowired
    private TransactionsRepository transactionsRepository;

    public List<Transactions> getAllTransactions() {
        return transactionsRepository.findAll();
    }

    public Optional<Transactions> getTransactionById(Long id) {
        return transactionsRepository.findById(id);
    }

    public Transactions createTransaction(Transactions transaction) {
        System.out.println("entered service");

        return transactionsRepository.save(transaction);
    }

    public Transactions updateTransaction(Long id, Transactions updatedTransaction) {
        return transactionsRepository.findById(id).map(transaction -> {
            transaction.setMember(updatedTransaction.getMember());
            transaction.setBook(updatedTransaction.getBook());
            transaction.setIssueDate(updatedTransaction.getIssueDate());
            transaction.setDueDate(updatedTransaction.getDueDate());
            transaction.setReturnDate(updatedTransaction.getReturnDate());
            return transactionsRepository.save(transaction);
        }).orElse(null);
    }

    public void deleteTransaction(Long id) {
        transactionsRepository.deleteById(id);
    }
}
