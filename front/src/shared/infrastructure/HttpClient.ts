export class HttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

type QueryParams = Record<string, string | undefined>;

interface HttpClientOptions {
  baseUrl: string;
  getToken: () => string | null;
  onUnauthorized: () => void;
}

/** Cliente HTTP da API do SDU: adiciona o JWT e converte respostas de erro em HttpError. */
export class HttpClient {
  private readonly options: HttpClientOptions;

  constructor(options: HttpClientOptions) {
    this.options = options;
  }

  async getJson<T>(path: string, query?: QueryParams): Promise<T> {
    const response = await this.send(path, { method: 'GET' }, query);
    return (await response.json()) as T;
  }

  async postJson(path: string, body: unknown): Promise<Response> {
    return this.send(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  async postForm(path: string, form: FormData, query?: QueryParams): Promise<Response> {
    return this.send(path, { method: 'POST', body: form }, query);
  }

  private async send(path: string, init: RequestInit, query?: QueryParams): Promise<Response> {
    const headers = new Headers(init.headers);
    const token = this.options.getToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);

    const response = await fetch(this.buildUrl(path, query), { ...init, headers });
    if (response.status === 401) this.options.onUnauthorized();
    if (!response.ok) throw new HttpError(response.status, await readErrorMessage(response));
    return response;
  }

  private buildUrl(path: string, query?: QueryParams): string {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value) params.set(key, value);
    }
    const search = params.toString();
    return `${this.options.baseUrl}${path}${search ? `?${search}` : ''}`;
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  const text = await response.text();
  if (response.headers.get('Content-Type')?.includes('text/plain') && text.length < 300) return text;
  return `Erro ${response.status} na API`;
}
