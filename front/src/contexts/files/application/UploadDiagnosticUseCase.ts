import { normalizeCid } from '../domain/MedicalRecord';
import { assertUploadAllowed } from '../domain/UploadPolicy';
import type { DiagnosticUpload, FileGateway } from './ports';

export class UploadDiagnosticUseCase {
  private readonly gateway: FileGateway;

  constructor(gateway: FileGateway) {
    this.gateway = gateway;
  }

  run(upload: DiagnosticUpload): Promise<void> {
    assertUploadAllowed(upload.file);
    return this.gateway.uploadDiagnostic({ ...upload, cid: normalizeCid(upload.cid) });
  }
}
