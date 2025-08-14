package com.example.Library_Management_System.LMS_Model;

import com.fasterxml.jackson.annotation.JsonBackReference;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;


@Entity
@Table(name = "Fines")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Fines {

    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private Long finesId;

    @OneToOne
    @JoinColumn(name = "transactionId", nullable = false)
    @JsonBackReference(value="fk_finesId")
    private Transactions transaction;

    private LocalDate paymentDate;

    private BigDecimal fineAmount;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime modifiedAt;


}
