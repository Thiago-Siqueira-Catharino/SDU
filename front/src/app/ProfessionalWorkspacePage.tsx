import { useState } from 'react';
import type { Citizen } from '../contexts/auth/domain/Citizen';
import { CitizenSearchPanel } from '../contexts/auth/presentation/CitizenSearchPanel';
import { useSession } from '../contexts/auth/presentation/SessionContext';
import { CitizenFilesPanel } from '../contexts/files/presentation/CitizenFilesPanel';

export function ProfessionalWorkspacePage() {
  const { session, logout } = useSession();
  const [selected, setSelected] = useState<Citizen | null>(null);

  return (
    <div className="workspace">
      <header className="topbar">
        <div>
          <p className="eyebrow">SDU</p>
          <strong>Área do profissional</strong>
        </div>
        <div className="topbar__user">
          <span className="muted">{session?.email}</span>
          <button className="button" type="button" onClick={logout}>Sair</button>
        </div>
      </header>

      <main className="workspace__grid">
        <CitizenSearchPanel selectedId={selected?.id ?? null} onSelect={setSelected} />
        {selected ? (
          <CitizenFilesPanel key={selected.id} citizenId={selected.id} citizenName={selected.name} />
        ) : (
          <section className="card panel panel--empty">
            <p className="muted">Selecione um paciente para ver e enviar exames e diagnósticos.</p>
          </section>
        )}
      </main>
    </div>
  );
}
