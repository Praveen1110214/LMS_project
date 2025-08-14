package com.example.Library_Management_System.LMS_Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class MemberContactInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="contact_id")
    private Long contactId;

    @Column(name="MemberEmail",nullable=false,unique = true)
    private String memberEmail;

    @Column(name="PhoneNumber",nullable = false,unique = true)
    private String phoneNumber;

    @Column(name="Address", nullable=false)
    private String address;

    @OneToOne
    @JoinColumn(name = "member_id")
    private Members members;
}
