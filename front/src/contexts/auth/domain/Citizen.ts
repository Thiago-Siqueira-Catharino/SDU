export interface Citizen {
  id: string;
  name: string;
  email: string;
}

/** Filtros da busca; a API compara valores exatos (o CPF como foi cadastrado). */
export interface CitizenSearch {
  name?: string;
  email?: string;
  cpf?: string;
}
