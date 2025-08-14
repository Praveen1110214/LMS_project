package com.example.Library_Management_System.LMS_Model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Transactions {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long transactoinId;

    @ManyToOne
    @JoinColumn(name="memberId", foreignKey =@ForeignKey(name = "memberId"),nullable=false)
    @JsonBackReference(value="fk_memberId")
    private Members member;

    @ManyToOne
    @JoinColumn(name="bookId", foreignKey = @ForeignKey(name="bookId"), nullable= false)
    @JsonBackReference(value="fk_bookId")
    private Books book;


    private LocalDate issueDate;

    private LocalDate dueDate;

    private LocalDate returnDate;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime modifiedAt;

    @OneToOne(mappedBy = "transaction", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonManagedReference(value = "fk_finesId")
    private Fines fines;



}
