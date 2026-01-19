// src/database.ts


export interface User {
  id: number;
  email: string;
  password_hash: string;
  role: 'user' | 'admin';
  created_at: string;
}

export class UserDatabase {
  constructor(private db: Database);

  createUser(email: string, passwordHash: string, role: string): User;
  getUserByEmail(email: string): User | null;
  getUserById(id: number): User | null;
}

