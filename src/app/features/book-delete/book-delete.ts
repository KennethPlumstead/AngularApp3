import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../core/book';

@Component({
  selector: 'app-book-delete',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './book-delete.html',
  styleUrl: './book-delete.css',
})
export class BookDeleteComponent implements OnInit {
  // Holds the book selected for deletion.
  book: Book | null = null;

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

  // Deletes the selected book and returns to the books page.
  deleteBook(): void {
    if (!this.book) return;

    this.bookService.deleteBook(this.book.id).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }
}