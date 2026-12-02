import type { FileSaver } from '../application/ports';
import type { DownloadedFile } from '../domain/ClinicalFile';

export class BrowserFileSaver implements FileSaver {
  save({ content, fileName }: DownloadedFile): void {
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    // Revogar no mesmo tick pode cancelar o download em alguns navegadores.
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}
