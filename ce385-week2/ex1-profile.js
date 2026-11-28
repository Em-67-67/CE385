// ใส่ข้อมูลจริงก่อนส่งงาน
const nickname = process.env.NICKNAME ?? "[ชื่อเล่น]";
const studentId = "68113202";
const age = process.env.AGE ?? "[อายุ]";
const major = "วิศวกรรมคอมพิวเตอร์";
const courseCount = process.env.COURSE_COUNT ?? "[จำนวนวิชา]";
// คำนวณปีจบโดยสมมติว่าเหลืออีกสองปี
const currentYear = 2569;
const yearsRemaining = 2;
console.log(`===== บัตรแนะนำตัว =====
ชื่อเล่น : ${nickname}
รหัสนักศึกษา : ${studentId}
อายุ : ${age} ปี
สาขาวิชา : ${major}
ลงทะเบียน : ${courseCount} วิชา
ปีที่จะจบ : ${currentYear + yearsRemaining}
========================`);
