import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../domain/models/book.model';
import { BookService } from '../domain/services/book.service';

@Injectable()
export class GetBooksUseCase {
  private readonly bookService = inject(BookService);

  execute(): Observable<Book[]> {
    return this.bookService.getList();
  }
}
