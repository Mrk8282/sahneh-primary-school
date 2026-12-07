import { env } from "cloudflare:workers";

export function tutorKey(): string {
  const config = env as unknown as {OPENAI_API_KEY?:string};
  return config.OPENAI_API_KEY?.trim() || "";
}
