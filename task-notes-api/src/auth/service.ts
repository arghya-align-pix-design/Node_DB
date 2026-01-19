// src/auth/service.ts
export class AuthService {
  constructor(private userDb: UserDatabase);

  async register(email: string, password: string): Promise<User>;
  async login(email: string, password: string): Promise<string>; // returns JWT
  verifyToken(token: string): JWTPayload;
}