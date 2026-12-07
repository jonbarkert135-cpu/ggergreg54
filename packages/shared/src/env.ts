import { z } from "zod";

// P-0004: каждое приложение валидирует свои env при старте и падает с ясной ошибкой.
const required = (name: string) =>
  z.string({ errorMap: () => ({ message: `Missing required env var: ${name}` }) }).min(1);

export const sharedEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace"]).default("info"),
  BRAND_NAME: z.string().min(1).optional(),
});

export const agentEnvSchema = sharedEnvSchema.extend({
  PORT: z.coerce.number().int().positive().default(3001),
  DATABASE_URL: required("DATABASE_URL"),
  REDIS_URL: required("REDIS_URL"),
  S3_ENDPOINT: z.string().url().default("http://localhost:9000"),
  S3_ACCESS_KEY_ID: required("S3_ACCESS_KEY_ID"),
  S3_SECRET_ACCESS_KEY: required("S3_SECRET_ACCESS_KEY"),
  S3_BUCKET: z.string().min(1).default("forge-artifacts"),
  DEEPSEEK_API_KEY: required("DEEPSEEK_API_KEY"),
  E2B_API_KEY: required("E2B_API_KEY"),
});

export const webEnvSchema = sharedEnvSchema.extend({
  AGENT_API_URL: z.string().url().default("http://localhost:3001"),
});

export type AgentEnv = z.infer<typeof agentEnvSchema>;
export type WebEnv = z.infer<typeof webEnvSchema>;

export function parseEnv<T extends z.ZodTypeAny>(schema: T, src: NodeJS.ProcessEnv): z.infer<T> {
  const parsed = schema.safeParse(src);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  return parsed.data;
}
