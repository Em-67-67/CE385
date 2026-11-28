# CE385 Workshop สัปดาห์ที่ 8

โครงการ Express, TypeScript, Zod และ Prisma 6.19 บน PostgreSQL
ใช้ Prisma 6.19 เพื่อให้ติดตั้งได้จากแพ็กเกจที่มีอยู่ในเครื่องการพัฒนา

1. สร้างฐานข้อมูล PostgreSQL แยกชื่อ `ce385_workshop8`
2. คัดลอก `.env.example` เป็น `.env` แล้วตั้ง `DATABASE_URL` ให้ตรงกับฐานข้อมูล
3. รัน `npm ci`, `npx prisma generate` และ `npm run db:deploy`
4. รัน `node --env-file=.env --import tsx prisma/seed.ts` เพื่อเพิ่มข้อมูลตัวอย่างห้าคน
5. รัน `node --env-file=.env --import tsx src/server.ts` เพื่อเปิด API ที่พอร์ต 3000
6. นำเข้า `CE385-week8.postman_collection.json` แล้วรันตามลำดับ ข้อ 3 ตั้งค่า studentId ให้ข้อ 4–6 อัตโนมัติ

| ข้อ | คำขอ | HTTP ที่คาด |
| --- | --- | --- |
| 1 | GET /api/v1/students?page=1&limit=3 | 200 |
| 2 | GET /api/v1/students?q=somying&sort=score&order=asc | 200 |
| 3 | POST /api/v1/students | 201 และ Location |
| 4 | GET /api/v1/students/{{studentId}} | 200 |
| 5 | PATCH /api/v1/students/{{studentId}} | 200 และ score เป็น 95 |
| 6 | DELETE /api/v1/students/{{studentId}} | 204 และ body ว่าง |

ปิดเซิร์ฟเวอร์ Workshop สัปดาห์ที่ 5 ก่อนรัน เพราะทั้งสองงานใช้พอร์ตเดียวกัน
