package com.example.Library_Management_System.LMS_Service;

import com.example.Library_Management_System.LMS_Model.Fines;
import com.example.Library_Management_System.LMS_Repository.FinesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class FinesService {

    @Autowired
    private FinesRepository finesRepository;

    public List<Fines> getAllFines(){
        return finesRepository.findAll();
    }

    public Fines getFinesById(Long finesId){
        return finesRepository.findById(finesId). orElseThrow(()-> new RuntimeException("Fine not found by the id"+finesId));
    }

    public Fines addFine(Fines fines) {
        return finesRepository.save(fines);
    }

    public Fines updateFine(Long id, Fines fineDetails) {
        Fines fines = getFinesById(id);
        fines.setPaymentDate(fineDetails.getPaymentDate());
        fines.setFineAmount(fineDetails.getFineAmount());
        fines.setTransaction(fineDetails.getTransaction());
        return finesRepository.save(fines);
    }
    public void deleteFine(Long finesId) {
        finesRepository.deleteById(finesId);
    }

}
