import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Book } from '../models/book.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'api/books';

  // Signal that stores the currently selected book.
  selectedBook = signal<Book | null>(null);

  // Signal that stores a list of favorite book IDs.
  favoriteBookIds = signal<number[]>([]);

  // Computed signal that returns the number of favorites.
  favoriteCount = computed(() => this.favoriteBookIds().length);

  constructor(private http: HttpClient) {}

  // Gets all books from the fake backend.
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(this.apiUrl);
  }

  // Gets one book by ID from the fake backend.
  getBookById(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  // Adds a new book to the fake backend.
  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book);
  }

  // Updates an existing book in the fake backend.
  updateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${book.id}`, book);
  }

  // Deletes a book from the fake backend by ID.
  deleteBook(id: number): Observable<Book> {
    return this.http.delete<Book>(`${this.apiUrl}/${id}`);
  }

  // Updates the selected book signal.
  setSelectedBook(book: Book | null): void {
    this.selectedBook.set(book);
  }

  // Adds or removes a book ID from favorites.
  toggleFavorite(bookId: number): void {
    const currentFavorites = this.favoriteBookIds();

    if (currentFavorites.includes(bookId)) {
      this.favoriteBookIds.set(
        currentFavorites.filter(id => id !== bookId)
      );
    } else {
      this.favoriteBookIds.set([...currentFavorites, bookId]);
    }
  }

  // Checks whether a book is currently a favorite.
  isFavorite(bookId: number): boolean {
    return this.favoriteBookIds().includes(bookId);
  }
}