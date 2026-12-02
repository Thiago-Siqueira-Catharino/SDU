import { useCallback, useEffect, useState } from 'react';
import { useContainer } from '../../../app/ContainerContext';
import { errorMessage } from '../../../shared/presentation/errorMessage';
import { KIND_LABELS, type ClinicalFile } from '../domain/ClinicalFile';
import { UploadForm } from './UploadForm';

interface Props {
  citizenId: string;
  citizenName: string;
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

export function CitizenFilesPanel({ citizenId, citizenName }: Props) {
  const { listCitizenFiles, downloadFile } = useContainer();
  const [files, setFiles] = useState<ClinicalFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setFiles(await listCitizenFiles.run(citizenId));
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setLoading(false);
    }
  }, [citizenId, listCitizenFiles]);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleDownload(fileId: string) {
    setDownloadingId(fileId);
    setError(null);
    try {
      await downloadFile.run(fileId);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setDownloadingId(null);
    }
  }

  return (
    <section className="card panel" aria-labelledby="files-title">
      <h2 id="files-title">Arquivos de {citizenName}</h2>

      {error && <p className="alert alert--error" role="alert">{error}</p>}
      {loading && <p className="muted">Carregando arquivos…</p>}
      {!loading && !error && files.length === 0 && <p className="muted">Nenhum exame ou diagnóstico enviado.</p>}

      {files.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Tipo</th>
              <th scope="col">Enviado em</th>
              <th scope="col"><span className="sr-only">Ações</span></th>
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file.id}>
                <td><span className={`badge badge--${file.kind.toLowerCase()}`}>{KIND_LABELS[file.kind]}</span></td>
                <td>{dateFormat.format(file.uploadedAt)}</td>
                <td className="table__actions">
                  <button
                    className="button button--small"
                    type="button"
                    onClick={() => void handleDownload(file.id)}
                    disabled={downloadingId === file.id}
                  >
                    {downloadingId === file.id ? 'Baixando…' : 'Baixar'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <UploadForm citizenId={citizenId} onUploaded={() => void load()} />
    </section>
  );
}
