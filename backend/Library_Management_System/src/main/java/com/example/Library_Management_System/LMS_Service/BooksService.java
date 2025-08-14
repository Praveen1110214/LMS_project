package com.example.Library_Management_System.LMS_Service;

import com.example.Library_Management_System.LMS_Model.Books;
import com.example.Library_Management_System.LMS_Repository.BooksRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.awt.print.Book;
import java.util.List;

@Service
public class BooksService {
    @Autowired
    private BooksRepository booksRepository;



    // Get all books
    public List<Books> getAllBooks() {
        return booksRepository.findAll();
    }

    // Get book by ID
    public Books getBookById(Long bookId) {
        return booksRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found with ID: " + bookId));
    }

    // Add a new book
    public Books addBook(Books books) {
        return booksRepository.save(books);
    }

    // Update an existing book
    public Books updateBook(Long bookId, Books bookDetails) {
        Books book = getBookById(bookId);
        book.setBookTitle(bookDetails.getBookTitle());
        book.setBookAuthor(bookDetails.getBookAuthor());
        book.setCategory(bookDetails.getCategory());
        book.setTotalCopies(bookDetails.getTotalCopies());
        book.setAvailableCopies(bookDetails.getAvailableCopies());
        return booksRepository.save(book);
    }

    // Delete a book by ID
    public void deleteBook(Long bookId) {
        booksRepository.deleteById(bookId);
    }
}
