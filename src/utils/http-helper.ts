import { StatusCode } from "./status-code";
import { HttpResponse } from "../models/http-statuscode-model";

// ─── 2xx — Sucesso ────────────────────────────────────────────────

export const ok = async (data: unknown): Promise<HttpResponse> => ({
  statusCode: StatusCode.SUCCESS,       // 200
  body: data,
});

export const created = async (data: unknown): Promise<HttpResponse> => ({
  statusCode: StatusCode.CREATED,       // 201
  body: data,
});

export const accepted = async (data: unknown): Promise<HttpResponse> => ({
  statusCode: StatusCode.ACCEPTED,      // 202
  body: data,
});

export const noContent = async (): Promise<HttpResponse> => ({
  statusCode: StatusCode.NO_CONTENT,    // 204
  body: null,
});

// ─── 3xx — Redirecionamento ───────────────────────────────────────

export const movedPermanently = async (url: string): Promise<HttpResponse> => ({
  statusCode: StatusCode.MOVED_PERMANENTLY, // 301
  body: { url },
});

export const notModified = async (): Promise<HttpResponse> => ({
  statusCode: StatusCode.NOT_MODIFIED,  // 304
  body: null,
});

// ─── 4xx — Erro do Cliente ────────────────────────────────────────

export const badRequest = async (message: string): Promise<HttpResponse> => ({
  statusCode: StatusCode.BAD_REQUEST,        // 400
  body: { message },
});

export const unauthorized = async (message = 'Não autorizado'): Promise<HttpResponse> => ({
  statusCode: StatusCode.UNAUTHORIZED,       // 401
  body: { message },
});

export const forbidden = async (message = 'Acesso negado'): Promise<HttpResponse> => ({
  statusCode: StatusCode.FORBIDDEN,          // 403
  body: { message },
});

export const notFound = async (message = 'Recurso não encontrado'): Promise<HttpResponse> => ({
  statusCode: StatusCode.NOT_FOUND,          // 404
  body: { message },
});

export const methodNotAllowed = async (message = 'Método não permitido'): Promise<HttpResponse> => ({
  statusCode: StatusCode.METHOD_NOT_ALLOWED, // 405
  body: { message },
});

export const conflict = async (message: string): Promise<HttpResponse> => ({
  statusCode: StatusCode.CONFLICT,           // 409
  body: { message },
});

export const unprocessableEntity = async (message: string): Promise<HttpResponse> => ({
  statusCode: StatusCode.UNPROCESSABLE_ENTITY, // 422
  body: { message },
});

export const tooManyRequests = async (message = 'Muitas requisições'): Promise<HttpResponse> => ({
  statusCode: StatusCode.TOO_MANY_REQUESTS,  // 429
  body: { message },
});

// ─── 5xx — Erro do Servidor ───────────────────────────────────────

export const internalError = async (message = 'Erro interno do servidor'): Promise<HttpResponse> => ({
  statusCode: StatusCode.INTERNAL_ERROR,     // 500
  body: { message },
});

export const notImplemented = async (message = 'Não implementado'): Promise<HttpResponse> => ({
  statusCode: StatusCode.NOT_IMPLEMENTED,    // 501
  body: { message },
});

export const badGateway = async (message = 'Bad gateway'): Promise<HttpResponse> => ({
  statusCode: StatusCode.BAD_GATEWAY,        // 502
  body: { message },
});

export const serviceUnavailable = async (message = 'Serviço indisponível'): Promise<HttpResponse> => ({
  statusCode: StatusCode.SERVICE_UNAVAILABLE, // 503
  body: { message },
});

export const gatewayTimeout = async (message = 'Gateway timeout'): Promise<HttpResponse> => ({
  statusCode: StatusCode.GATEWAY_TIMEOUT,    // 504
  body: { message },
});