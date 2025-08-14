package com.example.Library_Management_System.LMS_Model;

import jakarta.persistence.*;
import org.hibernate.annotations.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
public class Staff {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long staffId;

    @Column(name ="staffName" ,nullable= false)
    private String staffName;

    @Column(name = "staffEmail", unique = true, nullable = false)
    private String staffEmail;

    @Column(name = "role", nullable = false)
    private String role;

    @Column(name = "joinDate", nullable = false)
    private LocalDate joinDate;

    @CreationTimestamp
    @Column(name = "createdAt",nullable=false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name="modifiedAt",nullable=false)
    private LocalDateTime modifiedAt;

    public Long getStaffId() {
        return staffId;
    }

    public void setStaffId(Long staffId) {
        this.staffId = staffId;
    }

    public String getStaffName() {
        return staffName;
    }

    public void setStaffName(String staffName) {
        this.staffName = staffName;
    }

    public String getStaffEmail() {
        return staffEmail;
    }

    public void setStaffEmail(String staffEmail) {
        this.staffEmail = staffEmail;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public LocalDate getJoinDate() {
        return joinDate;
    }

    public void setJoinDate(LocalDate joinDate) {
        this.joinDate = joinDate;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getModifiedAt() {
        return modifiedAt;
    }

    public void setModifiedAt(LocalDateTime modifiedAt) {
        this.modifiedAt = modifiedAt;
    }

//    @Override
//    public String toString() {
//        return "Staff{" +
//                "staffId=" + staffId +
//                ", staffName='" + staffName + '\'' +
//                ", staffEmail='" + staffEmail + '\'' +
//                ", role='" + role + '\'' +
//                ", joinDate=" + joinDate +
//                ", createdAt=" + createdAt +
//                ", modifiedAt=" + modifiedAt +
//                '}';
//    }
}
