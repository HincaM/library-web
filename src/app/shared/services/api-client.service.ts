import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResult, normalizeApiResult } from '../models/api-result.model';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class ApiClientService {
  private readonly http = inject(HttpClient);
  private readonly notifications = inject(NotificationService);
  private readonly baseUrl = environment.apiUrl;

  post<T>(path: string, body: unknown = {}): Observable<T> {
    return this.http.post<ApiResult<T>>(`${this.baseUrl}${path}`, body).pipe(
      map((result) => this.unwrap(result)),
      catchError((error) => this.handleHttpError(error)),
    );
  }

  private handleHttpError(error: unknown) {
    let message = 'No se pudo conectar con el servidor.';

    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        message =
          'No se pudo conectar con la API. Verifica que el backend esté en ejecución y que el proxy esté activo.';
      } else if (typeof error.error?.Message === 'string') {
        message = error.error.Message;
      } else if (typeof error.error?.message === 'string') {
        message = error.error.message;
      } else {
        message = `Error del servidor (${error.status}).`;
      }
    } else if (error instanceof Error) {
      message = error.message;
    }

    this.notifications.error(message);
    return throwError(() => new Error(message));
  }

  private unwrap<T>(raw: ApiResult<T>): T {
    const result = normalizeApiResult(raw);

    if (!result.success) {
      const message = result.message ?? 'Ocurrió un error inesperado.';
      this.notifications.error(message);
      throw new Error(message);
    }

    if (result.data === null || result.data === undefined) {
      return true as T;
    }

    return result.data;
  }
}
