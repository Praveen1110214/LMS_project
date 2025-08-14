package com.example.Library_Management_System.LMS_Repository;

import com.example.Library_Management_System.LMS_Model.MemberContactInfo;
import com.example.Library_Management_System.LMS_Model.Members;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

public interface MemberContactInfoRepository extends JpaRepository<MemberContactInfo,Long> {
    MemberContactInfo findByMembers(Members member);
    @Modifying
    @Transactional
    @Query("DELETE FROM MemberContactInfo mci WHERE mci.members.memberId = :memberId")
    void deleteByMemberId(Long memberId);
}
