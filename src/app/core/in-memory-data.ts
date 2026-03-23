import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {

  // Creates a fake in-memory database for the book app.
  createDb() {
    const books: Book[] = [
      {
        id: 1,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        description: 'A practical guide to writing readable and maintainable code.',
        genre: 'Programming',
        year: 2008
      },
      {
        id: 2,
        title: 'Atomic Habits',
        author: 'James Clear',
        description: 'A book about building good habits and breaking bad ones.',
        genre: 'Self Improvement',
        year: 2018
      },
      {
        id: 3,
        title: 'The Hobbit',
        author: 'J.R.R. Tolkien',
        description: 'A fantasy adventure following Bilbo Baggins.',
        genre: 'Fantasy',
        year: 1937
      }
    ];

    return { books };
  }

  // Generates the next ID value for a new book.
  genId(books: Book[]): number {
    return books.length > 0 ? Math.max(...books.map(book => book.id)) + 1 : 1;
  }
}
