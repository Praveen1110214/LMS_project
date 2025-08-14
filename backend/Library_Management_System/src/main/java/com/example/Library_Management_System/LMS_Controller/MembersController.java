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

import com.example.Library_Management_System.LMS_Model.MemberContactInfo;
import com.example.Library_Management_System.LMS_Model.Members;
import com.example.Library_Management_System.LMS_Service.MembersService;

import lombok.RequiredArgsConstructor;
@CrossOrigin("http://localhost:3000")
@RestController
@RequestMapping("/api/members")
@RequiredArgsConstructor
public class MembersController {
    @Autowired
    private MembersService membersService;

    @PostMapping("/member")
    public ResponseEntity<MemberContactInfo> addMember(@RequestBody MemberContactInfo member){
        return ResponseEntity.ok(membersService.saveMembers(member)) ;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Members> getMember(@PathVariable("id") Long memberId){
        return ResponseEntity.ok(membersService.getMemberById(memberId));
    }


    @GetMapping("/all")
    public List<Members> getAllMembers() {
        return membersService.getAllMembers();
    }


    @PutMapping(value="/{id}")//,consumes = {"application/json","application/json;charset=UTF-8"})
    public ResponseEntity<MemberContactInfo> updateMember(@PathVariable("id") Long memberId, @RequestBody MemberContactInfo updatedMember) {
        return ResponseEntity.ok(membersService.updateMember(memberId, updatedMember));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMember(@PathVariable("id") Long memberId) {
        membersService.deleteMember(memberId);
        return ResponseEntity.noContent().build();
    }


}
