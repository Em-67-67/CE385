function toGrade(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) {
    return null;
  }
  // ตรวจจากคะแนนสูงลงมาเพื่อให้เงื่อนไขแรกที่ตรงเป็นเกรดสูงสุดของคะแนนนั้น
  if (score >= 80) {
    return "A";
  } else if (score >= 75) {
    return "B+";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 65) {
    return "C+";
  } else if (score >= 60) {
    return "C";
  } else if (score >= 55) {
    return "D+";
  } else if (score >= 50) {
    return "D";
  }
  return "F";
}
for (const score of [78, 95, 80, 79, 75, 70, 65, 60, 55, 50, 49, 0, -5, 120]) {
  const grade = toGrade(score);
  console.log(grade === null ? "คะแนนไม่ถูกต้อง ต้องอยู่ระหว่าง 0-100" : `คะแนน ${score} → เกรด ${grade}`);
}
