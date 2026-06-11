import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
        title: 'Inicio | Library Web',
      },
      {
        path: 'authors',
        loadComponent: () => import('./pages/authors/authors.page').then((m) => m.AuthorsPage),
        title: 'Autores | Library Web',
      },
      {
        path: 'books',
        loadComponent: () => import('./pages/books/books.page').then((m) => m.BooksPage),
        title: 'Libros | Library Web',
      },
      {
        path: 'users',
        loadComponent: () => import('./pages/users/users.page').then((m) => m.UsersPage),
        title: 'Usuarios | Library Web',
      },
      {
        path: 'loans',
        loadComponent: () => import('./pages/loans/loans.page').then((m) => m.LoansPage),
        title: 'Préstamos | Library Web',
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
