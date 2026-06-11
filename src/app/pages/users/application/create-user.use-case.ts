import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateUserCommand } from '../domain/models/user.model';
import { UserService } from '../domain/services/user.service';

@Injectable()
export class CreateUserUseCase {
  private readonly userService = inject(UserService);

  execute(command: CreateUserCommand): Observable<boolean> {
    return this.userService.create(command);
  }
}
