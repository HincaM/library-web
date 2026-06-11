export interface User {
  id: number;
  name: string;
  maximunNumberBooks: number;
  currentLoanBooks: number;
}

export interface CreateUserCommand {
  name: string;
  maximunNumberBooks: number;
}
