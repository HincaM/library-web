export interface Book {
  id: number;
  title: string;
  year: number;
  genre: string;
  totalPages: number;
  authorId: number;
}

export interface CreateBookCommand {
  title: string;
  year: number;
  genre: string;
  totalPages: number;
  authorId: number;
}
