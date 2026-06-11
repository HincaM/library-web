import { isPlatformBrowser } from '@angular/common';
import { Component, DestroyRef, PLATFORM_ID, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataTableComponent, TableColumn } from '../../shared/components/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { NotificationService } from '../../shared/services/notification.service';
import { CreateAuthorUseCase } from './application/create-author.use-case';
import { GetAuthorsUseCase } from './application/get-authors.use-case';
import { Author } from './domain/models/author.model';
import { AuthorApiService } from './infrastructure/author-api.service';
import { AuthorService } from './domain/services/author.service';

@Component({
  selector: 'app-authors-page',
  imports: [
    ReactiveFormsModule,
    PageHeaderComponent,
    DataTableComponent,
    LoadingSpinnerComponent,
    EmptyStateComponent,
  ],
  providers: [
    { provide: AuthorService, useClass: AuthorApiService },
    GetAuthorsUseCase,
    CreateAuthorUseCase,
  ],
  templateUrl: './authors.page.html',
  styleUrl: './authors.page.scss',
})
export class AuthorsPage {
  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly notifications = inject(NotificationService);
  private readonly getAuthorsUseCase = inject(GetAuthorsUseCase);
  private readonly createAuthorUseCase = inject(CreateAuthorUseCase);

  protected readonly authors = signal<Author[]>([]);
  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly showForm = signal(false);

  protected readonly columns: TableColumn<Author>[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'fullName', label: 'Nombre completo' },
    { key: 'dateOfBirth', label: 'Fecha de nacimiento', type: 'date' },
    { key: 'cityOfOrigin', label: 'Ciudad de origen' },
    { key: 'email', label: 'Correo electrónico' },
  ];

  protected readonly filterForm = this.fb.nonNullable.group({
    name: [''],
  });

  protected readonly authorForm = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(200)]],
    dateOfBirth: ['', Validators.required],
    cityOfOrigin: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
  });

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadAuthors();
    }
  }

  protected loadAuthors(): void {
    this.loading.set(true);
    const filter = this.filterForm.getRawValue();

    this.getAuthorsUseCase
      .execute(filter.name ? { name: filter.name } : undefined)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (authors) => {
          this.authors.set(authors);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  protected toggleForm(): void {
    this.showForm.update((value) => !value);
    if (!this.showForm()) {
      this.authorForm.reset();
    }
  }

  protected submitAuthor(): void {
    if (this.authorForm.invalid) {
      this.authorForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const { fullName, dateOfBirth, cityOfOrigin, email } = this.authorForm.getRawValue();

    this.createAuthorUseCase
      .execute({
        fullName,
        dateOfBirth: new Date(dateOfBirth).toISOString(),
        cityOfOrigin,
        email,
      })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.notifications.success('Autor creado correctamente.');
          this.authorForm.reset();
          this.showForm.set(false);
          this.saving.set(false);
          this.loadAuthors();
        },
        error: () => this.saving.set(false),
      });
  }

  protected isInvalid(controlName: keyof typeof this.authorForm.controls): boolean {
    const control = this.authorForm.controls[controlName];
    return control.invalid && control.touched;
  }
}
