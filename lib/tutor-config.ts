/**
 * The key is read only on the server. Keep it in the host's environment
 * variables or a local .env.local file; never expose it to client code.
 */
export function tutorKey(): string {
  return process.env.OPENAI_API_KEY?.trim() ?? "";
}
