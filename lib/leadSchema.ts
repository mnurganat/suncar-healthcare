import { z } from "zod";

// Одна схема для формы и сервера.
export const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().max(30).refine((v) => v.replace(/\D/g, "").length >= 10),
  email: z.union([z.literal(""), z.email().max(200)]).optional(),
  company: z.string().trim().max(200).optional(),
  end_user: z.string().trim().max(200).optional(),
  message: z.string().trim().max(2000).optional(),
  product_id: z.string().max(50).optional(),
  product_name: z.string().max(300).optional(),
  consent: z.literal(true),
  website: z.string().max(200).optional(), // ловушка для ботов, человек это поле не видит
});

export type LeadData = z.infer<typeof leadSchema>;
