import { StatusCode } from "../utils/status-code";

export interface HttpResponse {
  statusCode: StatusCode;
  body: unknown;
}