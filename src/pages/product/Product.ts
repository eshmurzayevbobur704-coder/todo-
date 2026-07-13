// schemas.ts
import { z } from "zod";

export const productSchema = z.object({
maxsulot_nomi: z
    .string()
    .min(2, "Mahsulot nomi kamida 2 ta belgidan iborat bo'lishi kerak")
    .max(50, "Mahsulot nomi juda uzun")
    .regex(/^[A-ZА-ЯOʻGʻ]/, "Mahsulot nomi bosh harf bilan boshlanishi kerak"),
    
  narxi: z
    .string()
    .min(1, "Narxni kiritishingiz shart")
    .refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
      message: "Narx musbat son bo'lishi kerak",
    }),
    kilogramm: z.string().min(1, "Kg tanlash shart"),

});

export type ProductForm = z.infer<typeof productSchema>;