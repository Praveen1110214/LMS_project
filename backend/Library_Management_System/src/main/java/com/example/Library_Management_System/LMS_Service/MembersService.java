package com.example.Library_Management_System.LMS_Service;

import com.example.Library_Management_System.LMS_Model.MemberContactInfo;
import com.example.Library_Management_System.LMS_Model.Members;
import com.example.Library_Management_System.LMS_Repository.MemberContactInfoRepository;
import com.example.Library_Management_System.LMS_Repository.MembersRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MembersService {

    @Autowired
    private MembersRepository membersRepository;

    @Autowired
    private MemberContactInfoRepository memberContactInfoRepository;

    public MemberContactInfo saveMembers(MemberContactInfo member){

        Members newMember =  membersRepository.save(member.getMembers()) ;
        member.setMembers(newMember);
        return memberContactInfoRepository.save(member);
    }

    public Members getMemberById(Long memberId) {
        return membersRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found with id: " + memberId));
    }
    public List<Members> getAllMembers() {
        return membersRepository.findAll();
    }


    public MemberContactInfo updateMember(Long memberId, MemberContactInfo updatedContact) {
        // Fetch existing member
        Members existingMember = membersRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member with ID " + memberId + " not found."));

        // Fetch existing contact info by member id
        MemberContactInfo existingContact = memberContactInfoRepository.findByMembers(existingMember);

        if (existingContact == null) {
            // No existing contact info, associate new one
            updatedContact.setMembers(existingMember);
            return memberContactInfoRepository.save(updatedContact);
        } else {
            // Update contact info fields
            existingContact.setMemberEmail(updatedContact.getMemberEmail());
            existingContact.setPhoneNumber(updatedContact.getPhoneNumber());
            existingContact.setAddress(updatedContact.getAddress());

            // Also update associated Member details if present
            if (updatedContact.getMembers() != null) {
                Members updatedMember = updatedContact.getMembers();
                existingMember.setMemberName(updatedMember.getMemberName());
                existingMember.setMembershipDate(updatedMember.getMembershipDate());
                membersRepository.save(existingMember);  // Save updated member
            }

            return memberContactInfoRepository.save(existingContact);
        }
    }





    public void deleteMember(Long memberId) {
        memberContactInfoRepository.deleteByMemberId(memberId);
        membersRepository.deleteById(memberId);
    }

}
