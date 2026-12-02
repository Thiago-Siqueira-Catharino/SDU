import type { HttpClient } from '../../../shared/infrastructure/HttpClient';
import type { CitizenGateway } from '../application/ports';
import type { Citizen, CitizenSearch } from '../domain/Citizen';

interface CitizenResponse {
  id: string;
  name: string;
  email: string;
}

export class HttpCitizenGateway implements CitizenGateway {
  private readonly http: HttpClient;

  constructor(http: HttpClient) {
    this.http = http;
  }

  async search(filter: CitizenSearch): Promise<Citizen[]> {
    const citizens = await this.http.getJson<CitizenResponse[]>('/api/User/professional/registered/citizens', {
      Name: filter.name,
      Email: filter.email,
      Cpf: filter.cpf,
    });
    return citizens.map(({ id, name, email }) => ({ id, name, email }));
  }
}
