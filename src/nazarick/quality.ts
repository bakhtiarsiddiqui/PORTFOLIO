export const profiles = {
  LITE: { dpr: 1, shadow: 512, dust: 24 },
  BALANCED: { dpr: 1.35, shadow: 1024, dust: 84 },
  ULTRA: { dpr: 2, shadow: 2048, dust: 160 },
};
export type Quality = keyof typeof profiles;
