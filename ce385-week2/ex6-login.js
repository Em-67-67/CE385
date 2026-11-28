function login(inputUser, inputPass, role, isActive, age) {
  if (!(inputUser === "admin" && inputPass === "ce385pass")) {
    return "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
  }
  if (isActive === false) {
    return "บัญชีนี้ถูกระงับการใช้งาน";
  }
  if (age < 18) {
    return "อายุไม่ถึงเกณฑ์";
  }
  if (role === "อาจารย์") {
    return "เข้าสู่ระบบสำเร็จ (สิทธิผู้ดูแล)";
  }
  if (role === "นักศึกษา") {
    return "เข้าสู่ระบบสำเร็จ (สิทธิทั่วไป)";
  }
  return "ไม่รู้จักสิทธิผู้ใช้";
}

// ตรวจชื่อผู้ใช้และรหัสผ่านก่อน เพราะต้องยืนยันตัวตนก่อนพิจารณาสิทธิ
// ตรวจอายุหลังยืนยันตัวตน เพื่อไม่เปิดเผยเงื่อนไขภายในผ่านข้อความตอบกลับก่อนตรวจบัญชี
for (const args of [
  ["admin", "ce385pass", "อาจารย์", true, 30],
  ["admin", "ce385pass", "นักศึกษา", true, 18],
  ["admin", "wrong", "อาจารย์", true, 30],
  ["guest", "ce385pass", "นักศึกษา", true, 20],
  ["admin", "ce385pass", "นักศึกษา", false, 20],
  ["admin", "ce385pass", "นักศึกษา", true, 17],
]) {
  console.log(login(...args));
}
