import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateAuthorCommand } from '../domain/models/author.model';
import { AuthorService } from '../domain/services/author.service';

@Injectable()
export class CreateAuthorUseCase {
  private readonly authorService = inject(AuthorService);

  execute(command: CreateAuthorCommand): Observable<boolean> {
    return this.authorService.create(command);
  }
}
