import type { Citizen, CitizenSearch } from '../domain/Citizen';
import type { Session } from '../domain/Session';

export interface AuthGateway {
  /** Autentica e devolve o JWT emitido pela API. */
  login(email: string, password: string): Promise<string>;
}

export interface SessionDecoder {
  decode(token: string): Session;
}

export interface TokenStore {
  load(): string | null;
  save(token: string): void;
  clear(): void;
}

export interface CitizenGateway {
  search(filter: CitizenSearch): Promise<Citizen[]>;
}
