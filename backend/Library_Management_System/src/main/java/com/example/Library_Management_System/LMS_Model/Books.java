package com.example.Library_Management_System.LMS_Model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Books {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="bookId")
    private Long bookId;

    @Column(name="bookTitle", nullable=false)
    private String bookTitle;

    @Column(name ="bookAuthor", nullable=false)
    private String bookAuthor;

    @Column(name="BookCategory", nullable=false)
    private String category;

    @Column(name="TotalCopies",nullable=false)
    private int totalCopies;

    @Column(name="AvailableCopies",nullable = false)
    private int availableCopies;

    @CreationTimestamp
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime modifiedAt;

    @OneToMany(mappedBy = "book",cascade = CascadeType.ALL,orphanRemoval = true)
    @JsonManagedReference(value="fk_bookId")
    private List<Transactions> tranactions;

//    public Long getBookId() {
//        return bookId;
//    }
//
//    public void setBookId(Long bookId) {
//        this.bookId = bookId;
//    }
//
//    public String getBookTitle() {
//        return bookTitle;
//    }
//
//    public void setBookTitle(String bookTitle) {
//        this.bookTitle = bookTitle;
//    }
//
//    public String getBookAuthor() {
//        return bookAuthor;
//    }
//
//    public void setBookAuthor(String bookAuthor) {
//        this.bookAuthor = bookAuthor;
//    }
//
//    public String getCategory() {
//        return category;
//    }
//
//    public void setCategory(String category) {
//        this.category = category;
//    }
//
//    public int getTotalCopies() {
//        return totalCopies;
//    }
//
//    public void setTotalCopies(int totalCopies) {
//        this.totalCopies = totalCopies;
//    }
//
//    public int getAvailableCopies() {
//        return availableCopies;
//    }
//
//    public void setAvailableCopies(int availableCopies) {
//        this.availableCopies = availableCopies;
//    }
//
//    public LocalDateTime getCreatedAt() {
//        return createdAt;
//    }
//
//    public void setCreatedAt(LocalDateTime createdAt) {
//        this.createdAt = createdAt;
//    }
//
//    public LocalDateTime getModifiedAt() {
//        return modifiedAt;
//    }
//
//    public void setModifiedAt(LocalDateTime modifiedAt) {
//        this.modifiedAt = modifiedAt;
//    }

//    @Override
//    public String toString() {
//        return "Book{" +
//                "bookId=" + bookId +
//                ", bookTitle='" + bookTitle + '\'' +
//                ", bookAuthor='" + bookAuthor + '\'' +
//                ", category='" + category + '\'' +
//                ", totalCopies=" + totalCopies +
//                ", availableCopies=" + availableCopies +
//                ", createdAt=" + createdAt +
//                ", modifiedAt=" + modifiedAt +
//                '}';
//    }
}
