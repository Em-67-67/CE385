import { z } from "zod";

const fields = {
  code: z.string().trim().regex(/^\d{8}$/, "รหัสนักศึกษาต้องมี 8 หลัก"),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email(),
  score: z.number().int().min(0).max(100),
  active: z.boolean(),
};

export const createStudent = z.object({
  ...fields,
  score: fields.score.default(0),
  active: fields.active.default(true),
}).strict();

export const updateStudent = z.object(fields).partial().strict()
  .refine((data) => Object.keys(data).length > 0, "ต้องส่งอย่างน้อยหนึ่งฟิลด์");

export const studentId = z.string().uuid();
export const listQuery = z.object({
  page: z.coerce.number().int().min(1).max(1000000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  q: z.string().trim().min(1).optional(),
  sort: z.enum(["code", "name", "score", "createdAt"]).default("createdAt"),
  order: z.enum(["asc", "desc"]).default("desc"),
});
