import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div class="container-fluid px-4">
          <a class="navbar-brand fw-bold d-flex align-items-center gap-2" routerLink="/">
            <i class="bi bi-book-half" aria-hidden="true"></i>
            Library Web
          </a>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Alternar navegación"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNavbar">
            <ul class="navbar-nav ms-auto gap-lg-1">
              @for (item of navItems; track item.path) {
                <li class="nav-item">
                  <a
                    class="nav-link d-flex align-items-center gap-2"
                    [routerLink]="item.path"
                    routerLinkActive="active"
                    [routerLinkActiveOptions]="{ exact: item.path === '/' }"
                  >
                    <i class="bi {{ item.icon }}" aria-hidden="true"></i>
                    {{ item.label }}
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>
      </nav>

      <main class="app-main container-fluid px-4 py-4">
        <router-outlet />
      </main>
    </div>
  `,
  styles: `
    .app-shell {
      min-height: 100dvh;
      background: linear-gradient(180deg, #f8fafc 0%, #eef2f7 100%);
    }

    .app-main {
      max-width: 1200px;
      margin: 0 auto;
    }

    .nav-link.active {
      font-weight: 600;
    }
  `,
})
export class MainLayoutComponent {
  protected readonly navItems: NavItem[] = [
    { label: 'Inicio', path: '/', icon: 'bi-house' },
    { label: 'Autores', path: '/authors', icon: 'bi-person-lines-fill' },
    { label: 'Libros', path: '/books', icon: 'bi-journal-text' },
    { label: 'Usuarios', path: '/users', icon: 'bi-people-fill' },
    { label: 'Préstamos', path: '/loans', icon: 'bi-arrow-left-right' },
  ];
}
