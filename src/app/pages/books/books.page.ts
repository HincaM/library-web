import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataTableComponent, TableColumn } from '../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationService } from '../../shared/services/notification.service';
import { GetAuthorsUseCase } from '../authors/application/get-authors.use-case';
import { Author } from '../authors/domain/models/author.model';
import { AuthorService } from '../authors/domain/services/author.service';
import { AuthorApiService } from '../authors/infrastructure/author-api.service';
import { CreateBookUseCase } from './application/create-book.use-case';
import { GetBooksUseCase } from './application/get-books.use-case';
import { Book } from './domain/models/book.model';
import { BookService } from './domain/services/book.service';
import { BookApiService } from './infrastructure/book-api.service';

@Component({
  selector: 'app-books-page',
  imports: [
    ReactiveFormsModule,
    PageHeaderComponent,
    DataTableComponent,
    LoadingSpinnerComponent,
    EmptyStateComponent,
  ],
  providers: [
    { provide: BookService, useClass: BookApiService },
    { provide: AuthorService, useClass: AuthorApiService },
    GetBooksUseCase,
    CreateBookUseCase,
    GetAuthorsUseCase,
  ],
  templateUrl: './books.page.html',
  styleUrl: './books.page.scss',
})
export class BooksPage {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly notifications = inject(NotificationService);
  private readonly getBooksUseCase = inject(GetBooksUseCase);
  private readonly createBookUseCase = inject(CreateBookUseCase);
  private readonly getAuthorsUseCase = inject(GetAuthorsUseCase);

  protected readonly books = signal<Book[]>([]);
  protected readonly authors = signal<Author[]>([]);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly showForm = signal(false);

  protected readonly authorNameById = computed(() => {
    const mapById = new Map(this.authors().map((author) => [author.id, author.fullName]));
    return (authorId: number) => mapById.get(authorId) ?? `Autor #${authorId}`;
  });

  protected readonly columns: TableColumn<Book>[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'title', label: 'Título' },
    { key: 'year', label: 'Año', type: 'number' },
    { key: 'genre', label: 'Género' },
    { key: 'totalPages', label: 'Páginas', type: 'number' },
    {
      key: 'authorId',
      label: 'Autor',
      format: (book) => this.authorNameById()(book.authorId),
    },
  ];

  protected readonly bookForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(150)]],
    year: [
      new Date().getFullYear(),
      [Validators.required, Validators.min(1000), Validators.max(9999)],
    ],
    genre: ['', [Validators.required, Validators.maxLength(50)]],
    totalPages: [1, [Validators.required, Validators.min(1)]],
    authorId: [0, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadData();
    }
  }

  protected loadData(): void {
    this.loading.set(true);

    this.getBooksUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (books) => {
          this.books.set(books);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });

    this.getAuthorsUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (authors) => this.authors.set(authors),
      });
  }

  protected toggleForm(): void {
    this.showForm.update((value) => !value);
    if (!this.showForm()) {
      this.bookForm.reset({
        year: new Date().getFullYear(),
        totalPages: 1,
        authorId: 0,
      });
    }
  }

  protected submitBook(): void {
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const value = this.bookForm.getRawValue();

    this.createBookUseCase
      .execute(value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notifications.success('Libro creado correctamente.');
          this.bookForm.reset({
            year: new Date().getFullYear(),
            totalPages: 1,
            authorId: 0,
          });
          this.showForm.set(false);
          this.saving.set(false);
          this.loadData();
        },
        error: () => this.saving.set(false),
      });
  }

  protected isInvalid(controlName: keyof typeof this.bookForm.controls): boolean {
    const control = this.bookForm.controls[controlName];
    return control.invalid && control.touched;
  }
}
