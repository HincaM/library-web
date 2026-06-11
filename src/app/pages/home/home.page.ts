import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

interface QuickLink {
  title: string;
  description: string;
  path: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, PageHeaderComponent],
  template: `
    <app-page-header
      title="Biblioteca"
      subtitle="Administra autores, libros, usuarios y préstamos desde un solo lugar."
    />

    <div class="row g-4">
      @for (link of quickLinks; track link.path) {
        <div class="col-md-6 col-lg-3">
          <a class="quick-card card h-100 shadow-sm text-decoration-none" [routerLink]="link.path">
            <div class="card-body p-4">
              <div class="quick-card__icon {{ link.color }}">
                <i class="bi {{ link.icon }}" aria-hidden="true"></i>
              </div>
              <h2 class="h5 mt-3 mb-2 text-body">{{ link.title }}</h2>
              <p class="text-muted mb-0">{{ link.description }}</p>
            </div>
          </a>
        </div>
      }
    </div>
  `,
  styles: `
    .quick-card {
      border: 0;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .quick-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 0.5rem 1.25rem rgba(15, 23, 42, 0.12) !important;
    }

    .quick-card__icon {
      width: 3rem;
      height: 3rem;
      border-radius: 0.75rem;
      display: grid;
      place-items: center;
      font-size: 1.35rem;
      color: #fff;
    }

    .quick-card__icon.primary {
      background: var(--bs-primary);
    }

    .quick-card__icon.success {
      background: var(--bs-success);
    }

    .quick-card__icon.warning {
      background: var(--bs-warning);
    }

    .quick-card__icon.info {
      background: var(--bs-info);
    }
  `,
})
export class HomePage {
  protected readonly quickLinks: QuickLink[] = [
    {
      title: 'Autores',
      description: 'Consulta y crea autores con filtros y validaciones.',
      path: '/authors',
      icon: 'bi-person-lines-fill',
      color: 'primary',
    },
    {
      title: 'Libros',
      description: 'Gestiona el catálogo de libros vinculados a autores.',
      path: '/books',
      icon: 'bi-journal-text',
      color: 'success',
    },
    {
      title: 'Usuarios',
      description: 'Gestiona usuarios y sus límites de préstamo.',
      path: '/users',
      icon: 'bi-people-fill',
      color: 'warning',
    },
    {
      title: 'Préstamos',
      description: 'Registra préstamos seleccionando usuario y libro.',
      path: '/loans',
      icon: 'bi-arrow-left-right',
      color: 'info',
    },
  ];
}
