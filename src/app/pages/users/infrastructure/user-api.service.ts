import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiClientService } from '../../../shared/services/api-client.service';
import { readProp } from '../../../shared/utils/api-mapper.util';
import { CreateUserCommand, User } from '../domain/models/user.model';
import { UserService } from '../domain/services/user.service';

@Injectable()
export class UserApiService extends UserService {
  private readonly api = inject(ApiClientService);

  getList(): Observable<User[]> {
    return this.api.post<User[] | string>('/users/getList', {}).pipe(
      map((data) => {
        if (!Array.isArray(data)) {
          return [];
        }
        return data.map((item) => this.mapUser(item));
      }),
    );
  }

  create(command: CreateUserCommand): Observable<boolean> {
    return this.api.post<boolean>('/users/create', {
      name: command.name,
      maximunNumberBooks: command.maximunNumberBooks,
    });
  }

  private mapUser(raw: object): User {
    return {
      id: readProp<number>(raw, 'id', 'Id') ?? 0,
      name: readProp<string>(raw, 'name', 'Name') ?? '',
      maximunNumberBooks:
        readProp<number>(raw, 'maximunNumberBooks', 'MaximunNumberBooks') ?? 0,
      currentLoanBooks: readProp<number>(raw, 'currentLoanBooks', 'CurrentLoanBooks') ?? 0,
    };
  }
}
