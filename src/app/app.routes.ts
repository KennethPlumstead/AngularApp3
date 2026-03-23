import { Routes } from '@angular/router';
import { BooksListComponent } from './features/books-list/books-list';
import { BookDetailComponent } from './features/book-detail/book-detail';
import { BookUpdateComponent } from './features/book-update/book-update';
import { BookDeleteComponent } from './features/book-delete/book-delete';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BooksListComponent },
  { path: 'books/:id', component: BookDetailComponent },
  { path: 'book/update/:id', component: BookUpdateComponent },
  { path: 'book/delete/:id', component: BookDeleteComponent },
  { path: '**', redirectTo: 'books' }
];