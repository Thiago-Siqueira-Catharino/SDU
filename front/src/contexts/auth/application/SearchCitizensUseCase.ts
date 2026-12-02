import type { Citizen, CitizenSearch } from '../domain/Citizen';
import type { CitizenGateway } from './ports';

export class SearchCitizensUseCase {
  private readonly gateway: CitizenGateway;

  constructor(gateway: CitizenGateway) {
    this.gateway = gateway;
  }

  run(filter: CitizenSearch): Promise<Citizen[]> {
    return this.gateway.search({
      name: filter.name?.trim() || undefined,
      email: filter.email?.trim() || undefined,
      cpf: filter.cpf?.trim() || undefined,
    });
  }
}
