import type { ClinicalFile } from '../domain/ClinicalFile';
import type { FileGateway } from './ports';

export class ListCitizenFilesUseCase {
  private readonly gateway: FileGateway;

  constructor(gateway: FileGateway) {
    this.gateway = gateway;
  }

  run(citizenId: string): Promise<ClinicalFile[]> {
    return this.gateway.listByCitizen(citizenId);
  }
}
