package com.example.Library_Management_System.LMS_Repository;

import com.example.Library_Management_System.LMS_Model.Transactions;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TransactionsRepository extends JpaRepository<Transactions,Long> {
}
