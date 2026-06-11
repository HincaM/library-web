import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataTableComponent, TableColumn } from '../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationService } from '../../shared/services/notification.service';
import { CreateUserUseCase } from './application/create-user.use-case';
import { GetUsersUseCase } from './application/get-users.use-case';
import { User } from './domain/models/user.model';
import { UserService } from './domain/services/user.service';
import { UserApiService } from './infrastructure/user-api.service';

@Component({
  selector: 'app-users-page',
  imports: [
    ReactiveFormsModule,
    PageHeaderComponent,
    DataTableComponent,
    LoadingSpinnerComponent,
    EmptyStateComponent,
  ],
  providers: [
    { provide: UserService, useClass: UserApiService },
    GetUsersUseCase,
    CreateUserUseCase,
  ],
  templateUrl: './users.page.html',
  styleUrl: './users.page.scss',
})
export class UsersPage {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly notifications = inject(NotificationService);
  private readonly getUsersUseCase = inject(GetUsersUseCase);
  private readonly createUserUseCase = inject(CreateUserUseCase);

  protected readonly users = signal<User[]>([]);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly showForm = signal(false);

  protected readonly columns: TableColumn<User>[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Nombre' },
    { key: 'maximunNumberBooks', label: 'Máx. libros', type: 'number' },
    { key: 'currentLoanBooks', label: 'Préstamos actuales', type: 'number' },
    {
      key: 'currentLoanBooks',
      label: 'Disponibilidad',
      format: (user) => this.formatAvailability(user),
    },
  ];

  protected readonly userForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(150)]],
    maximunNumberBooks: [3, [Validators.required, Validators.min(1)]],
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadUsers();
    }
  }

  protected loadUsers(): void {
    this.loading.set(true);

    this.getUsersUseCase
      .execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this.users.set(users);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  protected toggleForm(): void {
    this.showForm.update((value) => !value);
    if (!this.showForm()) {
      this.userForm.reset({ maximunNumberBooks: 3 });
    }
  }

  protected submitUser(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);

    this.createUserUseCase
      .execute(this.userForm.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notifications.success('Usuario creado correctamente.');
          this.userForm.reset({ maximunNumberBooks: 3 });
          this.showForm.set(false);
          this.saving.set(false);
          this.loadUsers();
        },
        error: () => this.saving.set(false),
      });
  }

  protected isInvalid(controlName: keyof typeof this.userForm.controls): boolean {
    const control = this.userForm.controls[controlName];
    return control.invalid && control.touched;
  }

  private formatAvailability(user: User): string {
    const remaining = user.maximunNumberBooks - user.currentLoanBooks;
    return remaining > 0 ? `${remaining} disponible(s)` : 'Sin cupo';
  }
}
