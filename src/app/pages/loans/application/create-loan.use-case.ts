import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateLoanCommand } from '../domain/models/loan.model';
import { LoanService } from '../domain/services/loan.service';

@Injectable()
export class CreateLoanUseCase {
  private readonly loanService = inject(LoanService);

  execute(command: CreateLoanCommand): Observable<boolean> {
    return this.loanService.create(command);
  }
}
