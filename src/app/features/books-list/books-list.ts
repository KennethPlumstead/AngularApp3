import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../core/book';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './books-list.html',
  styleUrl: './books-list.css',
})
export class BooksListComponent implements OnInit {
  // Holds all books loaded from the fake backend.
  books = signal<Book[]>([]);

  constructor(public bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  // Loads all books from the backend.
  loadBooks(): void {
    this.bookService.getBooks().subscribe((data) => {
      this.books.set(data);
    });
  }

  // Toggles whether a book is in the favorites list.
  toggleFavorite(id: number): void {
    this.bookService.toggleFavorite(id);
  }
}