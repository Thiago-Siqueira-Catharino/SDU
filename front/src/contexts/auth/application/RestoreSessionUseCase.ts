import { isSessionActive, type Session } from '../domain/Session';
import type { SessionDecoder, TokenStore } from './ports';

/** Recupera a sessão salva; descarta tokens expirados, inválidos ou de outro perfil. */
export class RestoreSessionUseCase {
  private readonly decoder: SessionDecoder;
  private readonly store: TokenStore;

  constructor(decoder: SessionDecoder, store: TokenStore) {
    this.decoder = decoder;
    this.store = store;
  }

  run(): Session | null {
    const token = this.store.load();
    if (!token) return null;

    try {
      const session = this.decoder.decode(token);
      if (session.role === 'Professional' && isSessionActive(session)) return session;
    } catch {
      // Token corrompido: cai no descarte abaixo.
    }
    this.store.clear();
    return null;
  }
}
