import { DomainError } from '../domain/DomainError';
import { HttpError } from '../infrastructure/HttpClient';

export function errorMessage(error: unknown): string {
  if (error instanceof DomainError) return error.message;
  if (error instanceof HttpError) {
    if (error.status === 401) return 'Sua sessão expirou. Entre novamente.';
    if (error.status === 403) return 'Você não tem permissão para esta ação.';
    if (error.status === 404) return 'Registro não encontrado.';
    if (error.status < 500) return error.message;
  }
  return 'Não foi possível concluir a operação. Tente novamente.';
}
