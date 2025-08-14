package com.example.Library_Management_System.LMS_Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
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

import com.example.Library_Management_System.LMS_Model.Fines;
import com.example.Library_Management_System.LMS_Service.FinesService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("http://localhost:3000")


@RestController
@RequestMapping("/api/fines")
@RequiredArgsConstructor
public class FinesController {
    @Autowired
    private FinesService finesService;

    @GetMapping("all")
    public List<Fines> getAllFines(){
        return finesService.getAllFines();
    }
    @GetMapping("/{finesId}")
    public ResponseEntity<Fines> getFineById(@PathVariable Long finesId) {
        Fines fines = finesService.getFinesById(finesId);
        return ResponseEntity.ok(fines);
    }

    @PostMapping(value = "/fine", consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<Fines> addFine(@RequestBody Fines fines) {
        Fines savedFine = finesService.addFine(fines);
        return ResponseEntity.ok(savedFine);
    }
    @PutMapping("/{finesId}")
    public ResponseEntity<Fines> updateFine(@PathVariable Long finesId, @RequestBody Fines fineDetails) {
        Fines updatedFine = finesService.updateFine(finesId, fineDetails);
        return ResponseEntity.ok(updatedFine);
    }

    @DeleteMapping("/{finesId}")
    public ResponseEntity<String> deleteFine(@PathVariable Long finesId) {
        finesService.deleteFine(finesId);
        return ResponseEntity.ok("Fine deleted successfully.");
    }


}
