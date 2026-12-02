import { normalizeExamType } from '../domain/MedicalRecord';
import { assertUploadAllowed } from '../domain/UploadPolicy';
import type { ExamUpload, FileGateway } from './ports';

export class UploadExamUseCase {
  private readonly gateway: FileGateway;

  constructor(gateway: FileGateway) {
    this.gateway = gateway;
  }

  run(upload: ExamUpload): Promise<void> {
    assertUploadAllowed(upload.file);
    return this.gateway.uploadExam({ ...upload, examType: normalizeExamType(upload.examType) });
  }
}
