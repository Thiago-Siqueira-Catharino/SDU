export type ClinicalFileKind = 'Exam' | 'Diagnostic';

export interface ClinicalFile {
  id: string;
  kind: ClinicalFileKind;
  uploadedAt: Date;
}

export const KIND_LABELS: Record<ClinicalFileKind, string> = {
  Exam: 'Exame',
  Diagnostic: 'Diagnóstico',
};

export interface DownloadedFile {
  content: Blob;
  fileName: string;
}
