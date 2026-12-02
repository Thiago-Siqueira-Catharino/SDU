import type { ClinicalFile, DownloadedFile } from '../domain/ClinicalFile';

export interface ExamUpload {
  citizenId: string;
  examType: string;
  file: File;
}

export interface DiagnosticUpload {
  citizenId: string;
  cid: string;
  file: File;
}

export interface FileGateway {
  listByCitizen(citizenId: string): Promise<ClinicalFile[]>;
  uploadExam(upload: ExamUpload): Promise<void>;
  uploadDiagnostic(upload: DiagnosticUpload): Promise<void>;
  download(fileId: string): Promise<DownloadedFile>;
}

export interface FileSaver {
  save(file: DownloadedFile): void;
}
