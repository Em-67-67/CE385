import express, { type ErrorRequestHandler } from "express";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "./prisma";
import { createStudent, listQuery, studentId, updateStudent } from "./student-schema";

class ApiError extends Error {
  constructor(readonly status: number, readonly code: string, message: string, readonly details?: unknown) {
    super(message);
  }
}

function parse<T>(schema: z.ZodType<T, z.ZodTypeDef, unknown>, input: unknown, status: number, rootField = "body"): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;
  const details = result.error.issues.map((issue) => ({
    field: issue.path.join(".") || rootField,
    message: issue.message,
  }));
  throw new ApiError(status, "VALIDATION_ERROR", "ข้อมูลที่ส่งมาไม่ถูกต้อง", details);
}

const app = express();
const students = express.Router();
const baseUrl = "/api/v1/students";

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - start} ms)`));
  next();
});
app.use(express.json());
app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use(baseUrl, students);

students.get("/", async (req, res) => {
  const { page, limit, q, sort, order } = parse(listQuery, req.query, 400);
  const where: Prisma.StudentWhereInput = q ? {
    OR: [
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { code: { contains: q } },
    ],
  } : {};
  const [data, total] = await prisma.$transaction([
    prisma.student.findMany({ where, orderBy: [{ [sort]: order }, { id: "asc" }], skip: (page - 1) * limit, take: limit }),
    prisma.student.count({ where }),
  ], { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
  res.json({ data, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } });
});

students.post("/", async (req, res) => {
  const input = parse(createStudent, req.body, 422);
  const data = await prisma.student.create({ data: input });
  res.location(`${baseUrl}/${data.id}`).status(201).json({ data });
});

students.get("/:id", async (req, res) => {
  const id = parse(studentId, req.params.id, 400, "id");
  const data = await prisma.student.findUnique({ where: { id } });
  if (!data) throw new ApiError(404, "NOT_FOUND", "ไม่พบนักศึกษา");
  res.json({ data });
});

students.patch("/:id", async (req, res) => {
  const id = parse(studentId, req.params.id, 400, "id");
  const input = parse(updateStudent, req.body, 422);
  const data = await prisma.student.update({ where: { id }, data: input });
  res.json({ data });
});

students.delete("/:id", async (req, res) => {
  const id = parse(studentId, req.params.id, 400, "id");
  await prisma.student.delete({ where: { id } });
  res.status(204).end();
});

app.use(() => { throw new ApiError(404, "ROUTE_NOT_FOUND", "ไม่พบเส้นทาง"); });

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  let failure = error;
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      const target = error.meta?.target;
      failure = new ApiError(409, "DUPLICATE", "ข้อมูลนี้มีอยู่แล้วในระบบ", { field: Array.isArray(target) ? target[0] : target });
    } else if (error.code === "P2025") {
      failure = new ApiError(404, "NOT_FOUND", "ไม่พบนักศึกษา");
    }
  } else if (error.type === "entity.parse.failed") {
    failure = new ApiError(400, "INVALID_JSON", "รูปแบบ JSON ไม่ถูกต้อง");
  }

  if (failure instanceof ApiError) {
    res.status(failure.status).json({ error: { code: failure.code, message: failure.message, details: failure.details } });
    return;
  }
  console.error(failure);
  res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "เกิดข้อผิดพลาดภายในระบบ" } });
};
app.use(errorHandler);
app.listen(3000, () => console.log("Listening on http://localhost:3000"));
