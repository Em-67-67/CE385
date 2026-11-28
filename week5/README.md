# CE385 Workshop สัปดาห์ที่ 5

ติดตั้งด้วย `npm ci` แล้วเปิดด้วย `npm start` เซิร์ฟเวอร์ใช้พอร์ต 3000
นำเข้าไฟล์ `CE385-week5.postman_collection.json` ใน Postman แล้วรันทั้งสี่รายการตามลำดับ

| คำขอ | ผลที่คาด |
| --- | --- |
| GET /api/v1/todos/health | 200 และ status เป็น ok |
| GET /api/v1/todos/ | 200 และรายการตั้งต้นสี่รายการ |
| GET /api/v1/todos/2 | 200 และรายการ id 2 |
| POST /api/v1/todos/todos | 201 และรายการใหม่ที่ผ่าน validateTodo |

POST ใช้ JSON ที่มี title, done และ priority โดย priority รองรับ low, medium และ high
เส้นทาง POST เป็น /todos ภายใน router ตามโจทย์ จึงมี todos สองครั้งใน URL เต็ม
ข้อมูลถูกเก็บในหน่วยความจำและจะเริ่มใหม่เมื่อปิดเซิร์ฟเวอร์
