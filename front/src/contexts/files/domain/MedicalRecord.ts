import { DomainError } from '../../../shared/domain/DomainError';

class InvalidMedicalRecordError extends DomainError {}

/** Código CID-10: letra, dois dígitos e subcategoria opcional (ex.: J45 ou J45.0). */
const CID_PATTERN = /^[A-Z]\d{2}(\.\d{1,2})?$/;

export function normalizeCid(raw: string): string {
  const cid = raw.trim().toUpperCase();
  if (!CID_PATTERN.test(cid)) throw new InvalidMedicalRecordError('CID inválido. Use o formato A00 ou A00.0.');
  return cid;
}

/** O backend guarda o tipo de exame em maiúsculas. */
export function normalizeExamType(raw: string): string {
  const examType = raw.trim().toUpperCase();
  if (!examType) throw new InvalidMedicalRecordError('Informe o tipo de exame.');
  return examType;
}
