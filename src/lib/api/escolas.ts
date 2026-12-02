export type Escola = {
  id: string;
  nome: string;
  endereco: string;
};

export type EscolaInput = Pick<Escola, "nome" | "endereco">;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 0) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

async function request<T>(path = "", init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new ApiError(
      "A variável NEXT_PUBLIC_API_URL não foi configurada. Defina a URL do recurso no mockapi.io (ex.: https://seu-projeto.mockapi.io/escolas).",
    );
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init?.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      "Não foi possível conectar à API. Verifique sua conexão e a URL configurada.",
    );
  }

  if (!response.ok) {
    const details = await response.text().catch(() => "");
    throw new ApiError(
      details
        ? `A API respondeu ${response.status}: ${details}`
        : `A API respondeu com o status ${response.status}.`,
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}

export function listEscolas(): Promise<Escola[]> {
  return request<Escola[]>();
}

export function createEscola(data: EscolaInput): Promise<Escola> {
  return request<Escola>("", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateEscola(id: string, data: EscolaInput): Promise<Escola> {
  return request<Escola>(`/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deleteEscola(id: string): Promise<Escola> {
  return request<Escola>(`/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Ocorreu um erro inesperado.";
}
