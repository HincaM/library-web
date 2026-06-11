import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiClientService } from '../../../shared/services/api-client.service';
import { readProp } from '../../../shared/utils/api-mapper.util';
import { Author, CreateAuthorCommand, GetAuthorsFilter } from '../domain/models/author.model';
import { AuthorService } from '../domain/services/author.service';

@Injectable()
export class AuthorApiService extends AuthorService {
  private readonly api = inject(ApiClientService);

  getList(filter: GetAuthorsFilter = {}): Observable<Author[]> {
    return this.api.post<Author[] | string>('/authors/getList', filter).pipe(
      map((data) => {
        if (!Array.isArray(data)) {
          return [];
        }
        return data.map((item) => this.mapAuthor(item));
      }),
    );
  }

  create(command: CreateAuthorCommand): Observable<boolean> {
    return this.api.post<boolean>('/authors/create', command);
  }

  private mapAuthor(raw: object): Author {
    return {
      id: readProp<number>(raw, 'id', 'Id') ?? 0,
      fullName: readProp<string>(raw, 'fullName', 'FullName') ?? '',
      dateOfBirth: readProp<string>(raw, 'dateOfBirth', 'DateOfBirth') ?? '',
      cityOfOrigin: readProp<string>(raw, 'cityOfOrigin', 'CityOfOrigin') ?? '',
      email: readProp<string>(raw, 'email', 'Email') ?? '',
    };
  }
}
