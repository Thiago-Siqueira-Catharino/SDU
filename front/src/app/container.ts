import { LoginUseCase } from '../contexts/auth/application/LoginUseCase';
import { LogoutUseCase } from '../contexts/auth/application/LogoutUseCase';
import { RestoreSessionUseCase } from '../contexts/auth/application/RestoreSessionUseCase';
import { SearchCitizensUseCase } from '../contexts/auth/application/SearchCitizensUseCase';
import { HttpAuthGateway } from '../contexts/auth/infrastructure/HttpAuthGateway';
import { HttpCitizenGateway } from '../contexts/auth/infrastructure/HttpCitizenGateway';
import { JwtSessionDecoder } from '../contexts/auth/infrastructure/JwtSessionDecoder';
import { SessionStorageTokenStore } from '../contexts/auth/infrastructure/SessionStorageTokenStore';
import { DownloadFileUseCase } from '../contexts/files/application/DownloadFileUseCase';
import { ListCitizenFilesUseCase } from '../contexts/files/application/ListCitizenFilesUseCase';
import { UploadDiagnosticUseCase } from '../contexts/files/application/UploadDiagnosticUseCase';
import { UploadExamUseCase } from '../contexts/files/application/UploadExamUseCase';
import { BrowserFileSaver } from '../contexts/files/infrastructure/BrowserFileSaver';
import { HttpFileGateway } from '../contexts/files/infrastructure/HttpFileGateway';
import { HttpClient } from '../shared/infrastructure/HttpClient';

/** Composition root: liga cada caso de uso às implementações concretas (como o Program.cs no backend). */
export function createContainer() {
  const unauthorizedListeners = new Set<() => void>();
  const tokenStore = new SessionStorageTokenStore();
  const decoder = new JwtSessionDecoder();
  const http = new HttpClient({
    baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
    getToken: () => tokenStore.load(),
    onUnauthorized: () => unauthorizedListeners.forEach((listener) => listener()),
  });
  const fileGateway = new HttpFileGateway(http);

  return {
    onUnauthorized(listener: () => void): () => void {
      unauthorizedListeners.add(listener);
      return () => unauthorizedListeners.delete(listener);
    },
    login: new LoginUseCase(new HttpAuthGateway(http), decoder, tokenStore),
    logout: new LogoutUseCase(tokenStore),
    restoreSession: new RestoreSessionUseCase(decoder, tokenStore),
    searchCitizens: new SearchCitizensUseCase(new HttpCitizenGateway(http)),
    listCitizenFiles: new ListCitizenFilesUseCase(fileGateway),
    uploadExam: new UploadExamUseCase(fileGateway),
    uploadDiagnostic: new UploadDiagnosticUseCase(fileGateway),
    downloadFile: new DownloadFileUseCase(fileGateway, new BrowserFileSaver()),
  };
}

export type Container = ReturnType<typeof createContainer>;
