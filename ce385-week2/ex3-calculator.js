const workshopRaw = 48;
const attendance = 9;
const project = 17;
const midterm = 15;
const final = 24;
const workshopMax = 60;
const workshopWeight = 20;
const totalMax = 100;
const target = 80;
// แปลงคะแนน Workshop เป็นสัดส่วนของคะแนนเต็มแล้วคูณน้ำหนัก
const workshop = (workshopRaw / workshopMax) * workshopWeight;
const total = workshop + attendance + project + midterm + final;
// หารด้วยคะแนนเต็มแล้วแปลงสัดส่วนเป็นเปอร์เซ็นต์
const percent = (total / totalMax) * 100;
const remaining = target - total;
console.log(`===== สรุปคะแนน CE385 =====
Workshop : ${workshop.toFixed(2)}
เข้าเรียน : ${attendance.toFixed(2)}
โปรเจกต์ : ${project.toFixed(2)}
กลางภาค : ${midterm.toFixed(2)}
ปลายภาค : ${final.toFixed(2)}
คะแนนรวม : ${total.toFixed(2)}
คิดเป็น : ${percent.toFixed(2)}%
อีกกี่คะแนนถึงเป้าหมาย : ${remaining.toFixed(2)}`);
