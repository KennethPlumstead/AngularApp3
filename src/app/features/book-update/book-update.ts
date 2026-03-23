import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../core/book';

@Component({
  selector: 'app-book-update',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-update.html',
  styleUrl: './book-update.css',
})
export class BookUpdateComponent implements OnInit {
  // Holds the book being edited.
  book: Book = {
    id: 0,
    title: '',
    author: '',
    description: '',
    genre: '',
    year: new Date().getFullYear()
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.bookService.getBookById(id).subscribe((data) => {
      this.book = data;
    });
  }

  // Sends the updated book to the backend.
  updateBook(): void {
    this.bookService.updateBook(this.book).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }
}