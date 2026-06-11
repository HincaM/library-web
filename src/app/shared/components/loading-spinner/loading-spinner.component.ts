import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  template: `
    <div class="loading-spinner" role="status" [attr.aria-label]="label()">
      <div class="spinner-border text-primary" role="presentation"></div>
      @if (message()) {
        <span class="loading-spinner__message">{{ message() }}</span>
      }
    </div>
  `,
  styles: `
    .loading-spinner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      padding: 2.5rem 1rem;
    }

    .loading-spinner__message {
      color: var(--bs-secondary-color);
      font-size: 0.95rem;
    }
  `,
})
export class LoadingSpinnerComponent {
  readonly message = input('Cargando...');
  readonly label = input('Cargando contenido');
}
