// ประกาศตัวแปรที่ยังไม่ได้กำหนดค่าเพื่อเปรียบเทียบกับ null
let missingValue;
const values = ["สวัสดี", 20, true, missingValue, null, [1, 2, 3]];
for (const value of values) {
  console.log(`ค่า: ${Array.isArray(value) ? JSON.stringify(value) : value} | ชนิด: ${typeof value}`);
}
console.log(`typeof null = ${typeof null} แต่ null เป็นค่าดั้งเดิม ไม่ใช่ออบเจ็กต์`);
console.log(`ตัวแปรที่ยังไม่ได้กำหนดค่า: ${typeof missingValue}`);
console.log(`typeof NaN = ${typeof Number("abc")}`);
// แปลงข้อความเป็นตัวเลขก่อนบวกหรือเปรียบเทียบ
const inputAge = "20";
const inputScore = "85.5";
console.log(`อายุบวก 5: ${Number(inputAge) + 5}`);
console.log(`คะแนน: ${Number(inputScore).toFixed(1)}`);
console.log(`เทียบก่อนและหลังแปลง: ${inputAge === 20}, ${Number(inputAge) === 20}`);
