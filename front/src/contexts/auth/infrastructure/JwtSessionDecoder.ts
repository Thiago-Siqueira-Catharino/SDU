import type { SessionDecoder } from '../application/ports';
import type { Role, Session } from '../domain/Session';

// O JwtSecurityTokenHandler do .NET pode emitir as claims com nome curto ou com a URI completa.
const ROLE_CLAIMS = ['role', 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
const ID_CLAIMS = ['nameid', 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'];
const ROLES: readonly Role[] = ['Citizen', 'Professional', 'Entity'];

type Claims = Record<string, unknown>;

export class JwtSessionDecoder implements SessionDecoder {
  decode(token: string): Session {
    const claims = parsePayload(token);
    const role = pickClaim(claims, ROLE_CLAIMS);
    const userId = pickClaim(claims, ID_CLAIMS);
    const email = typeof claims.sub === 'string' ? claims.sub : '';
    const exp = typeof claims.exp === 'number' ? claims.exp : 0;

    if (!userId || !isRole(role)) throw new Error('Token sem identificação ou perfil válido');
    return { token, userId, email, role, expiresAt: new Date(exp * 1000) };
  }
}

function parsePayload(token: string): Claims {
  const payload = token.split('.')[1];
  if (!payload) throw new Error('Token JWT malformado');
  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
  const json = new TextDecoder().decode(Uint8Array.from(atob(base64), (c) => c.charCodeAt(0)));
  return JSON.parse(json) as Claims;
}

function pickClaim(claims: Claims, names: string[]): string | undefined {
  for (const name of names) {
    const value = claims[name];
    if (typeof value === 'string') return value;
  }
  return undefined;
}

function isRole(value: string | undefined): value is Role {
  return ROLES.includes(value as Role);
}
