import Fastify from "fastify";
import { brand, agentEnvSchema, parseEnv } from "@forge/shared";

// Заглушка до фазы 02 (агентный цикл). Промпт P-0004: env валидируется при старте.
const env = parseEnv(agentEnvSchema, process.env);

const app = Fastify({ logger: { level: env.LOG_LEVEL } });

app.get("/health", async () => ({ ok: true, service: brand.name }));

app
  .listen({ port: env.PORT, host: "0.0.0.0" })
  .then(() => app.log.info(`${brand.name} agent listening on :${env.PORT}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
