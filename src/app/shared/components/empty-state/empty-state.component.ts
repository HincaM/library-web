import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty-state text-center" role="status">
      <i class="bi {{ icon() }} empty-state__icon" aria-hidden="true"></i>
      <h2 class="h5 mb-2">{{ title() }}</h2>
      <p class="text-muted mb-0">{{ description() }}</p>
    </div>
  `,
  styles: `
    .empty-state {
      padding: 2.5rem 1rem;
    }

    .empty-state__icon {
      font-size: 2.5rem;
      color: var(--bs-secondary-color);
      margin-bottom: 0.75rem;
      display: block;
    }
  `,
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly description = input('No hay registros para mostrar.');
  readonly icon = input('bi-inbox');
}
