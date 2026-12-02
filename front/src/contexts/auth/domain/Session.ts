export type Role = 'Citizen' | 'Professional' | 'Entity';

export interface Session {
  token: string;
  userId: string;
  email: string;
  role: Role;
  expiresAt: Date;
}

export function isSessionActive(session: Session, now: Date = new Date()): boolean {
  return session.expiresAt.getTime() > now.getTime();
}
