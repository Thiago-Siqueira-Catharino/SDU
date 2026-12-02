import { AccessDeniedError, MissingCredentialsError } from '../domain/errors';
import type { Session } from '../domain/Session';
import type { AuthGateway, SessionDecoder, TokenStore } from './ports';

export class LoginUseCase {
  private readonly gateway: AuthGateway;
  private readonly decoder: SessionDecoder;
  private readonly store: TokenStore;

  constructor(gateway: AuthGateway, decoder: SessionDecoder, store: TokenStore) {
    this.gateway = gateway;
    this.decoder = decoder;
    this.store = store;
  }

  async run(email: string, password: string): Promise<Session> {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) throw new MissingCredentialsError();

    const token = await this.gateway.login(trimmedEmail, password);
    const session = this.decoder.decode(token);
    if (session.role !== 'Professional') throw new AccessDeniedError();

    this.store.save(token);
    return session;
  }
}
