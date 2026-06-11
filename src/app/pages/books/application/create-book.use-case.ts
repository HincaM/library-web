import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CreateBookCommand } from '../domain/models/book.model';
import { BookService } from '../domain/services/book.service';

@Injectable()
export class CreateBookUseCase {
  private readonly bookService = inject(BookService);

  execute(command: CreateBookCommand): Observable<boolean> {
    return this.bookService.create(command);
  }
}
