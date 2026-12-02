import { DomainError } from '../../../shared/domain/DomainError';

export class InvalidCredentialsError extends DomainError {
  constructor() {
    super('Não foi possível entrar. Verifique e-mail e senha.');
  }
}

export class AccessDeniedError extends DomainError {
  constructor() {
    super('Esta área é exclusiva para profissionais de saúde.');
  }
}

export class MissingCredentialsError extends DomainError {
  constructor() {
    super('Informe e-mail e senha.');
  }
}
