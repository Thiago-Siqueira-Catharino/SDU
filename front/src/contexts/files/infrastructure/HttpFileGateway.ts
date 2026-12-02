import type { HttpClient } from '../../../shared/infrastructure/HttpClient';
import type { DiagnosticUpload, ExamUpload, FileGateway } from '../application/ports';
import type { ClinicalFile, ClinicalFileKind, DownloadedFile } from '../domain/ClinicalFile';

interface FileResponse {
  id: string;
  type: string;
  date: string;
}

const EXTENSION_BY_TYPE: Record<string, string> = {
  'image/png': '.png',
  'application/pdf': '.pdf',
  'application/msword': '.doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
};

export class HttpFileGateway implements FileGateway {
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  async listByCitizen(citizenId: string): Promise<ClinicalFile[]> {
    const files = await this.http.getJson<FileResponse[]>('/api/File/getbyid', { civilianId: citizenId });
    return files.filter((file) => isKind(file.type)).map(toClinicalFile);
  }

  // examType e cid são strings sem [FromForm] no FileController; o [ApiController] as lê da query string.
  async uploadExam({ citizenId, examType, file }: ExamUpload): Promise<void> {
    await this.http.postForm('/api/File/upload/exam', uploadForm(citizenId, file), { examType });
  }

  async uploadDiagnostic({ citizenId, cid, file }: DiagnosticUpload): Promise<void> {
    await this.http.postForm('/api/File/upload/diagnostic', uploadForm(citizenId, file), { cid });
  }

  async download(fileId: string): Promise<DownloadedFile> {
    const form = new FormData();
    form.set('FileId', fileId);
    const response = await this.http.postForm('/api/File/download', form);
    const content = await response.blob();
    return { content, fileName: fileNameFrom(response, fileId, content.type) };
  }
}

function uploadForm(citizenId: string, file: File): FormData {
  const form = new FormData();
  form.set('civilianId', citizenId);
  form.set('file', file);
  return form;
}

function isKind(type: string): type is ClinicalFileKind {
  return type === 'Exam' || type === 'Diagnostic';
}

function toClinicalFile(file: FileResponse): ClinicalFile {
  // UploadDate é gravado em UTC, mas volta do banco sem fuso.
  const hasZone = /Z|[+-]\d{2}:\d{2}$/.test(file.date);
  return { id: file.id, kind: file.type as ClinicalFileKind, uploadedAt: new Date(hasZone ? file.date : `${file.date}Z`) };
}

function fileNameFrom(response: Response, fileId: string, contentType: string): string {
  const disposition = response.headers.get('Content-Disposition') ?? '';
  const encoded = /filename\*=UTF-8''([^;]+)/i.exec(disposition)?.[1];
  if (encoded) return decodeURIComponent(encoded);
  const plain = /filename="?([^";]+)"?/i.exec(disposition)?.[1];
  if (plain) return plain;
  return `${fileId}${EXTENSION_BY_TYPE[contentType] ?? ''}`;
}
