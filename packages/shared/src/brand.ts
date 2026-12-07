// Единая точка бренда (P-0003). Имя меняется здесь или через env BRAND_NAME.
const name = process.env.BRAND_NAME ?? "Forge";

export const brand = {
  name,
  company: process.env.BRAND_COMPANY ?? "Forge Labs",
  slogan: `${name}: AI-ассистент с песочницей для работы с файлами`,
  url: process.env.BRAND_URL ?? "https://example.com",
  supportEmail: process.env.BRAND_SUPPORT_EMAIL ?? "support@example.com",
} as const;

export type Brand = typeof brand;
