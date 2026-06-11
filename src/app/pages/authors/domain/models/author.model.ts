export interface Author {
  id: number;
  fullName: string;
  dateOfBirth: string;
  cityOfOrigin: string;
  email: string;
}

export interface GetAuthorsFilter {
  name?: string;
}

export interface CreateAuthorCommand {
  fullName: string;
  dateOfBirth: string;
  cityOfOrigin: string;
  email: string;
}
