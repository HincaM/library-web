import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Author, GetAuthorsFilter } from '../domain/models/author.model';
import { AuthorService } from '../domain/services/author.service';

@Injectable()
export class GetAuthorsUseCase {
  private readonly authorService = inject(AuthorService);

  execute(filter?: GetAuthorsFilter): Observable<Author[]> {
    return this.authorService.getList(filter);
  }
}
