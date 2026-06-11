import { Observable } from 'rxjs';
import { CreateUserCommand, User } from '../models/user.model';

export abstract class UserService {
  abstract getList(): Observable<User[]>;
  abstract create(command: CreateUserCommand): Observable<boolean>;
}
