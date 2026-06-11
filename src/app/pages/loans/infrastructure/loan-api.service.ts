import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../../../shared/services/api-client.service';
import { CreateLoanCommand } from '../domain/models/loan.model';
import { LoanService } from '../domain/services/loan.service';

@Injectable()
export class LoanApiService extends LoanService {
  private readonly api = inject(ApiClientService);

  create(command: CreateLoanCommand): Observable<boolean> {
    return this.api.post<boolean>('/books/loan-book', {
      BookId: command.bookId,
      UserId: command.userId,
    });
  }
}
