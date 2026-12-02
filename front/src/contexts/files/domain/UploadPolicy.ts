import { DomainError } from '../../../shared/domain/DomainError';

/** Mesmas regras do UploadUseCase do backend: PNG, PDF, DOC ou DOCX, até 50 MB. */
const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
export const ACCEPTED_EXTENSIONS = ['.png', '.pdf', '.doc', '.docx'] as const;
const ACCEPTED_TYPES = new Set([
  'image/png',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

interface UploadCandidate {
  name: string;
  size: number;
  type: string;
}

class InvalidUploadError extends DomainError {}

export function assertUploadAllowed(file: UploadCandidate): void {
  if (file.size === 0) throw new InvalidUploadError('O arquivo está vazio.');
  if (file.size > MAX_UPLOAD_BYTES) throw new InvalidUploadError('O arquivo passa do limite de 50 MB.');

  const extension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
  const extensionOk = (ACCEPTED_EXTENSIONS as readonly string[]).includes(extension);
  if (!extensionOk || !ACCEPTED_TYPES.has(file.type.toLowerCase())) {
    throw new InvalidUploadError('Formato não aceito. Envie PNG, PDF, DOC ou DOCX.');
  }
}
