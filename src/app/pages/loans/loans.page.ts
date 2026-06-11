import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DataTableComponent, TableColumn } from '../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationService } from '../../shared/services/notification.service';
import { GetBooksUseCase } from '../books/application/get-books.use-case';
import { Book } from '../books/domain/models/book.model';
import { BookService } from '../books/domain/services/book.service';
import { BookApiService } from '../books/infrastructure/book-api.service';
import { GetUsersUseCase } from '../users/application/get-users.use-case';
import { User } from '../users/domain/models/user.model';
import { UserService } from '../users/domain/services/user.service';
import { UserApiService } from '../users/infrastructure/user-api.service';
import { CreateLoanUseCase } from './application/create-loan.use-case';
import { LoanService } from './domain/services/loan.service';
import { LoanApiService } from './infrastructure/loan-api.service';

@Component({
  selector: 'app-loans-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    PageHeaderComponent,
    DataTableComponent,
    LoadingSpinnerComponent,
    EmptyStateComponent,
  ],
  providers: [
    { provide: LoanService, useClass: LoanApiService },
    { provide: BookService, useClass: BookApiService },
    { provide: UserService, useClass: UserApiService },
    CreateLoanUseCase,
    GetBooksUseCase,
    GetUsersUseCase,
  ],
  templateUrl: './loans.page.html',
  styleUrl: './loans.page.scss',
})
export class LoansPage {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly notifications = inject(NotificationService);
  private readonly createLoanUseCase = inject(CreateLoanUseCase);
  private readonly getBooksUseCase = inject(GetBooksUseCase);
  private readonly getUsersUseCase = inject(GetUsersUseCase);

  protected readonly books = signal<Book[]>([]);
  protected readonly users = signal<User[]>([]);
  protected readonly loadingBooks = signal(false);
  protected readonly loadingUsers = signal(false);
  protected readonly saving = signal(false);

  protected readonly loading = computed(() => this.loadingBooks() || this.loadingUsers());

  protected readonly availableUsers = computed(() =>
    this.users().filter((user) => user.currentLoanBooks < user.maximunNumberBooks),
  );

  protected readonly selectedUser = computed(() => {
    const userId = this.loanForm.controls.userId.value;
    return this.users().find((user) => user.id === userId) ?? null;
  });

  protected readonly bookColumns: TableColumn<Book>[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'title', label: 'Título' },
    { key: 'year', label: 'Año', type: 'number' },
    { key: 'genre', label: 'Género' },
  ];

  protected readonly userColumns: TableColumn<User>[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Nombre' },
    { key: 'currentLoanBooks', label: 'En préstamo', type: 'number' },
    { key: 'maximunNumberBooks', label: 'Máximo', type: 'number' },
    {
      key: 'maximunNumberBooks',
      label: 'Estado',
      format: (user) => this.formatUserStatus(user),
    },
  ];

  protected readonly loanForm = this.fb.nonNullable.group({
    bookId: [0, [Validators.required, Validators.min(1)]],
    userId: [0, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadData();
    }
  }

  protected loadData(): void {
    this.loadBooks();
    this.loadUsers();
  }

  protected loadBooks(): void {
    this.loadingBooks.set(true);

    this.getBooksUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (books) => {
          this.books.set(books);
          this.loadingBooks.set(false);
        },
        error: () => this.loadingBooks.set(false),
      });
  }

  protected loadUsers(): void {
    this.loadingUsers.set(true);

    this.getUsersUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this.users.set(users);
          this.loadingUsers.set(false);
        },
        error: () => this.loadingUsers.set(false),
      });
  }

  protected submitLoan(): void {
    if (this.loanForm.invalid) {
      this.loanForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const value = this.loanForm.getRawValue();

    this.createLoanUseCase
      .execute(value)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notifications.success('Préstamo registrado correctamente.');
          this.loanForm.reset({ bookId: 0, userId: 0 });
          this.saving.set(false);
          this.loadUsers();
        },
        error: () => this.saving.set(false),
      });
  }

  protected isInvalid(controlName: keyof typeof this.loanForm.controls): boolean {
    const control = this.loanForm.controls[controlName];
    return control.invalid && control.touched;
  }

  protected formatUserStatus(user: User): string {
    const remaining = user.maximunNumberBooks - user.currentLoanBooks;
    return remaining > 0 ? 'Disponible' : 'Sin cupo';
  }
}
