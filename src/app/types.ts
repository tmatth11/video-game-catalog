export type ErrorResponse =
  | { type: 'NOT_FOUND'; message: string }
  | { type: 'NETWORK'; message: string }
  | { type: 'UNKNOWN'; message: string };
