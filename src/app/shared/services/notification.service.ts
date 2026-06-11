import { Injectable, inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly toastr = inject(ToastrService);

  success(message: string, title = 'Éxito'): void {
    this.toastr.success(message, title);
  }

  error(message: string, title = 'Error'): void {
    this.toastr.error(message, title);
  }

  info(message: string, title = 'Información'): void {
    this.toastr.info(message, title);
  }

  warning(message: string, title = 'Advertencia'): void {
    this.toastr.warning(message, title);
  }
}
