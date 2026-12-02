import { HttpError, type HttpClient } from '../../../shared/infrastructure/HttpClient';
import type { AuthGateway } from '../application/ports';
import { InvalidCredentialsError } from '../domain/errors';

export class HttpAuthGateway implements AuthGateway {
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  async login(email: string, password: string): Promise<string> {
    try {
      const response = await this.http.postJson('/api/User/login', { email, password });
      // Ok(token) em string pode vir como text/plain ou como JSON ("...").
      const token = (await response.text()).trim().replace(/^"|"$/g, '');
      if (!token) throw new InvalidCredentialsError();
      return token;
    } catch (error) {
      // A API responde 500 para credenciais inválidas (ArgumentException sem tratamento).
      if (error instanceof HttpError) throw new InvalidCredentialsError();
      throw error;
    }
  }
}
