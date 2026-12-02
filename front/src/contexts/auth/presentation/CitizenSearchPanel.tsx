import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useContainer } from '../../../app/ContainerContext';
import { errorMessage } from '../../../shared/presentation/errorMessage';
import type { Citizen, CitizenSearch } from '../domain/Citizen';

interface Props {
  selectedId: string | null;
  onSelect(citizen: Citizen): void;
}

export function CitizenSearchPanel({ selectedId, onSelect }: Props) {
  const { searchCitizens } = useContainer();
  const [filter, setFilter] = useState<CitizenSearch>({});
  const [citizens, setCitizens] = useState<Citizen[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(
    async (criteria: CitizenSearch) => {
      setLoading(true);
      setError(null);
      try {
        setCitizens(await searchCitizens.run(criteria));
      } catch (caught) {
        setError(errorMessage(caught));
      } finally {
        setLoading(false);
      }
    },
    [searchCitizens],
  );

  useEffect(() => {
    void search({});
  }, [search]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void search(filter);
  }

  function handleClear() {
    setFilter({});
    void search({});
  }

  return (
    <section className="card panel" aria-labelledby="citizens-title">
      <h2 id="citizens-title">Pacientes</h2>
      <form className="filters" onSubmit={handleSubmit}>
        <label className="field">
          <span>Nome completo</span>
          <input value={filter.name ?? ''} onChange={(e) => setFilter({ ...filter, name: e.target.value })} />
        </label>
        <label className="field">
          <span>E-mail</span>
          <input type="email" value={filter.email ?? ''} onChange={(e) => setFilter({ ...filter, email: e.target.value })} />
        </label>
        <label className="field">
          <span>CPF</span>
          <input inputMode="numeric" value={filter.cpf ?? ''} onChange={(e) => setFilter({ ...filter, cpf: e.target.value })} />
        </label>
        <div className="filters__actions">
          <button className="button button--primary" type="submit" disabled={loading}>Buscar</button>
          <button className="button" type="button" onClick={handleClear} disabled={loading}>Limpar</button>
        </div>
        <p className="hint">A busca compara valores exatos.</p>
      </form>

      {error && <p className="alert alert--error" role="alert">{error}</p>}
      {loading && <p className="muted">Carregando pacientes…</p>}
      {!loading && !error && citizens.length === 0 && <p className="muted">Nenhum paciente encontrado.</p>}

      <ul className="list">
        {citizens.map((citizen) => (
          <li key={citizen.id}>
            <button
              type="button"
              className={`list__item${citizen.id === selectedId ? ' list__item--active' : ''}`}
              aria-pressed={citizen.id === selectedId}
              onClick={() => onSelect(citizen)}
            >
              <strong>{citizen.name}</strong>
              <span className="muted">{citizen.email}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
