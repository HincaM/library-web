import { Observable } from 'rxjs';
import { Author, CreateAuthorCommand, GetAuthorsFilter } from '../models/author.model';

export abstract class AuthorService {
  abstract getList(filter?: GetAuthorsFilter): Observable<Author[]>;
  abstract create(command: CreateAuthorCommand): Observable<boolean>;
}
