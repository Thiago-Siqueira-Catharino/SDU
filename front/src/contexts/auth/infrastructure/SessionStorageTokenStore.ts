import type { TokenStore } from '../application/ports';

const KEY = 'sdu.token';

/** sessionStorage: o token some ao fechar a aba, o que reduz a exposição de dados de saúde. */
export class SessionStorageTokenStore implements TokenStore {
  load(): string | null {
    return sessionStorage.getItem(KEY);
  }

  save(token: string): void {
    sessionStorage.setItem(KEY, token);
  }

  clear(): void {
    sessionStorage.removeItem(KEY);
  }
}
