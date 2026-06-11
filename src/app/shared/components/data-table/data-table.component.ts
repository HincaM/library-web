import { Component, input } from '@angular/core';

export interface TableColumn<T> {
  key: keyof T | string;
  label: string;
  type?: 'text' | 'date' | 'number';
  format?: (row: T) => string;
}

@Component({
  selector: 'app-data-table',
  imports: [],
  template: `
    <div class="table-responsive rounded-3 border">
      <table class="table table-hover align-middle mb-0">
        <thead class="table-light">
          <tr>
            @for (column of columns(); track column.key) {
              <th scope="col">{{ column.label }}</th>
            }
          </tr>
        </thead>
        <tbody>
          @for (row of data(); track trackRow($index, row)) {
            <tr>
              @for (column of columns(); track column.key) {
                <td>{{ formatCell(row, column) }}</td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class DataTableComponent<T extends object> {
  readonly columns = input.required<TableColumn<T>[]>();
  readonly data = input.required<T[]>();
  readonly trackBy = input<keyof T>('id' as keyof T);

  protected trackRow(index: number, row: T): string | number {
    const key = this.trackBy();
    const value = row[key];
    return typeof value === 'string' || typeof value === 'number' ? value : index;
  }

  protected formatCell(row: T, column: TableColumn<T>): string {
    if (column.format) {
      return column.format(row);
    }

    const value = row[column.key as keyof T];

    if (value === null || value === undefined) {
      return '—';
    }

    if (column.type === 'date' && value instanceof Date) {
      return value.toLocaleDateString('es-ES');
    }

    if (column.type === 'date' && typeof value === 'string') {
      return new Date(value).toLocaleDateString('es-ES');
    }

    return String(value);
  }
}
