import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../domain/models/user.model';
import { UserService } from '../domain/services/user.service';

@Injectable()
export class GetUsersUseCase {
  private readonly userService = inject(UserService);

  execute(): Observable<User[]> {
    return this.userService.getList();
  }
}
