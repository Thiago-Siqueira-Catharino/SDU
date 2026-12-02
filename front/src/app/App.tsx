import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from '../contexts/auth/presentation/LoginPage';
import { RequireProfessional } from '../contexts/auth/presentation/RequireProfessional';
import { SessionProvider } from '../contexts/auth/presentation/SessionContext';
import { createContainer } from './container';
import { ContainerContext } from './ContainerContext';
import { ProfessionalWorkspacePage } from './ProfessionalWorkspacePage';

export function App() {
  const [container] = useState(createContainer);

  return (
    <ContainerContext.Provider value={container}>
      <SessionProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/profissional"
              element={
                <RequireProfessional>
                  <ProfessionalWorkspacePage />
                </RequireProfessional>
              }
            />
            <Route path="*" element={<Navigate to="/profissional" replace />} />
          </Routes>
        </BrowserRouter>
      </SessionProvider>
    </ContainerContext.Provider>
  );
}
