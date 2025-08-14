package com.example.Library_Management_System.LMS_Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Library_Management_System.LMS_Model.Transactions;
import com.example.Library_Management_System.LMS_Service.TransactionsService;

import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@CrossOrigin("http://localhost:3000")

@RestController
@RequestMapping("/api/transactions")
@NoArgsConstructor
@AllArgsConstructor
public class TransactionsController {



        @Autowired
        private TransactionsService transactionsService;

        @GetMapping("/all")
        public List<Transactions> getAllTransactions() {
            return transactionsService.getAllTransactions();
        }

        @GetMapping("/{id}")
        public ResponseEntity<Transactions> getTransactionById(@PathVariable("id") Long id) {
            return transactionsService.getTransactionById(id)
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }

        @PostMapping("/create-transaction")
        public Transactions createTransaction(@RequestBody Transactions transaction) {
            return transactionsService.createTransaction(transaction);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Transactions> updateTransaction(@PathVariable Long id, @RequestBody Transactions updatedTransaction) {
            Transactions transaction = transactionsService.updateTransaction(id, updatedTransaction);
            return transaction != null ? ResponseEntity.ok(transaction) : ResponseEntity.notFound().build();
        }

        @DeleteMapping("/{id}")
        public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {
            transactionsService.deleteTransaction(id);
            return ResponseEntity.noContent().build();
        }

    }

