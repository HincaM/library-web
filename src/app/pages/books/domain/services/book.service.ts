import { Observable } from 'rxjs';
import { Book, CreateBookCommand } from '../models/book.model';

export abstract class BookService {
  abstract getList(): Observable<Book[]>;
  abstract create(command: CreateBookCommand): Observable<boolean>;
}
