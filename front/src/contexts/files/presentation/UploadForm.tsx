import { useRef, useState, type FormEvent } from 'react';
import { useContainer } from '../../../app/ContainerContext';
import { errorMessage } from '../../../shared/presentation/errorMessage';
import { KIND_LABELS, type ClinicalFileKind } from '../domain/ClinicalFile';
import { ACCEPTED_EXTENSIONS } from '../domain/UploadPolicy';

interface Props {
  citizenId: string;
  onUploaded(): void;
}

export function UploadForm({ citizenId, onUploaded }: Props) {
  const { uploadExam, uploadDiagnostic } = useContainer();
  const fileInput = useRef<HTMLInputElement>(null);
  const [kind, setKind] = useState<ClinicalFileKind>('Exam');
  const [detail, setDetail] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!file) {
      setFeedback({ type: 'error', text: 'Selecione um arquivo.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);
    try {
      if (kind === 'Exam') await uploadExam.run({ citizenId, examType: detail, file });
      else await uploadDiagnostic.run({ citizenId, cid: detail, file });

      setDetail('');
      setFile(null);
      if (fileInput.current) fileInput.current.value = '';
      setFeedback({ type: 'success', text: `${KIND_LABELS[kind]} enviado.` });
      onUploaded();
    } catch (caught) {
      setFeedback({ type: 'error', text: errorMessage(caught) });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="upload" onSubmit={handleSubmit}>
      <h3>Enviar arquivo</h3>
      <fieldset className="segmented">
        <legend className="sr-only">Tipo de arquivo</legend>
        {(Object.keys(KIND_LABELS) as ClinicalFileKind[]).map((option) => (
          <label key={option} className={option === kind ? 'segmented__option segmented__option--active' : 'segmented__option'}>
            <input
              type="radio"
              name="kind"
              value={option}
              checked={option === kind}
              onChange={() => {
                setKind(option);
                setDetail('');
              }}
            />
            {KIND_LABELS[option]}
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>{kind === 'Exam' ? 'Tipo de exame' : 'CID'}</span>
        <input
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder={kind === 'Exam' ? 'Ex.: hemograma' : 'Ex.: J45.0'}
          required
        />
      </label>
      <label className="field">
        <span>Arquivo ({ACCEPTED_EXTENSIONS.join(', ')} · até 50 MB)</span>
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPTED_EXTENSIONS.join(',')}
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          required
        />
      </label>

      {feedback && (
        <p className={`alert alert--${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>
          {feedback.text}
        </p>
      )}
      <button className="button button--primary" type="submit" disabled={submitting}>
        {submitting ? 'Enviando…' : 'Enviar'}
      </button>
    </form>
  );
}
