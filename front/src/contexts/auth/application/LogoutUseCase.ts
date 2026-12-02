import type { TokenStore } from './ports';

export class LogoutUseCase {
  private readonly store: TokenStore;

  constructor(store: TokenStore) {
    this.store = store;
  }

  run(): void {
    this.store.clear();
  }
}
