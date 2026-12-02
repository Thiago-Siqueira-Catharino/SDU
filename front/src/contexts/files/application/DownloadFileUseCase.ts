import type { FileGateway, FileSaver } from './ports';

export class DownloadFileUseCase {
  private readonly gateway: FileGateway;
  private readonly saver: FileSaver;

  constructor(gateway: FileGateway, saver: FileSaver) {
    this.gateway = gateway;
    this.saver = saver;
  }

  async run(fileId: string): Promise<void> {
    this.saver.save(await this.gateway.download(fileId));
  }
}
