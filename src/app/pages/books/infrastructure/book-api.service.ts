import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiClientService } from '../../../shared/services/api-client.service';
import { readProp } from '../../../shared/utils/api-mapper.util';
import { Book, CreateBookCommand } from '../domain/models/book.model';
import { BookService } from '../domain/services/book.service';

@Injectable()
export class BookApiService extends BookService {
  private readonly api = inject(ApiClientService);

  getList(): Observable<Book[]> {
    return this.api.post<Book[] | string>('/books/getList', {}).pipe(
      map((data) => {
        if (!Array.isArray(data)) {
          return [];
        }
        return data.map((item) => this.mapBook(item));
      }),
    );
  }

  create(command: CreateBookCommand): Observable<boolean> {
    return this.api.post<boolean>('/books/create', command);
  }

  private mapBook(raw: object): Book {
    return {
      id: readProp<number>(raw, 'id', 'Id') ?? 0,
      title: readProp<string>(raw, 'title', 'Title') ?? '',
      year: readProp<number>(raw, 'year', 'Year') ?? 0,
      genre: readProp<string>(raw, 'genre', 'Genre') ?? '',
      totalPages: readProp<number>(raw, 'totalPages', 'TotalPages') ?? 0,
      authorId: readProp<number>(raw, 'authorId', 'AuthorId') ?? 0,
    };
  }
}
