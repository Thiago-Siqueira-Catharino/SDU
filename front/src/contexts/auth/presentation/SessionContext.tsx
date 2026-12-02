import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useContainer } from '../../../app/ContainerContext';
import type { Session } from '../domain/Session';

interface SessionContextValue {
  session: Session | null;
  login(email: string, password: string): Promise<void>;
  logout(): void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const container = useContainer();
  const [session, setSession] = useState<Session | null>(() => container.restoreSession.run());

  const logout = useCallback(() => {
    container.logout.run();
    setSession(null);
  }, [container]);

  const login = useCallback(
    async (email: string, password: string) => setSession(await container.login.run(email, password)),
    [container],
  );

  useEffect(() => container.onUnauthorized(logout), [container, logout]);

  const value = useMemo(() => ({ session, login, logout }), [session, login, logout]);
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionContextValue {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession precisa estar dentro de SessionProvider');
  return value;
}
