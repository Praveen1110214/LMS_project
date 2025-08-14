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

import com.example.Library_Management_System.LMS_Model.Books;
import com.example.Library_Management_System.LMS_Service.BooksService;
@CrossOrigin("http://localhost:3000")
@RestController
@RequestMapping("/api/books")
public class BooksController {


    @Autowired
    private BooksService booksService;

    // Get all books
    @GetMapping("/all")
    public List<Books> getAllBooks() {
        return booksService.getAllBooks();
    }

    // Get book by ID
    @GetMapping("/{id}")
    public ResponseEntity<Books> getBookById(@PathVariable("id") Long bookId) {
        Books books = booksService.getBookById(bookId);
        return ResponseEntity.ok(books);
    }

    // Add a new book
    @PostMapping("/book")
    public ResponseEntity<Books> addBook(@RequestBody Books books) {
        Books savedBook = booksService.addBook(books);
        return ResponseEntity.ok(savedBook);
    }

    // Update an existing book
    @PutMapping("/{id}")
    public ResponseEntity<Books> updateBook(@PathVariable("id") Long bookId, @RequestBody Books bookDetails) {
        Books updatedBook = booksService.updateBook(bookId, bookDetails);
        return ResponseEntity.ok(updatedBook);
    }

    // Delete a book by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteBook(@PathVariable("id") Long bookId) {
        booksService.deleteBook(bookId);
        return ResponseEntity.ok("Book deleted successfully.");
    }
}
