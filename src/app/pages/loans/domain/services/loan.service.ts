import { Observable } from 'rxjs';
import { CreateLoanCommand } from '../models/loan.model';

export abstract class LoanService {
  abstract create(command: CreateLoanCommand): Observable<boolean>;
}
