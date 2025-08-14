package com.example.Library_Management_System.LMS_Service;

import com.example.Library_Management_System.LMS_Model.Staff;
import com.example.Library_Management_System.LMS_Repository.StaffRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StaffService {
    @Autowired
    private StaffRepository staffRepository;

    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    public Optional<Staff> getStaffById(Long id) {
        return staffRepository.findById(id);
    }

    public Staff createStaff(Staff staff) {
        return staffRepository.save(staff);
    }

    public Staff updateStaff(Long id, Staff updatedStaff) {
        return staffRepository.findById(id).map(staff -> {
            staff.setStaffName(updatedStaff.getStaffName());
            staff.setStaffEmail(updatedStaff.getStaffEmail());
            staff.setRole(updatedStaff.getRole());
            staff.setJoinDate(updatedStaff.getJoinDate());
            return staffRepository.save(staff);
        }).orElse(null);
    }

    public void deleteStaff(Long id) {
        staffRepository.deleteById(id);
    }
}
