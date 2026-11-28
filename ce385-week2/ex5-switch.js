function getMenuPrice(menu) {
  switch (menu) {
    case "ข้าวผัด":
    case "ข้าวมันไก่":
    // จงใจ fall-through เพราะทั้งสามเมนูราคาเท่ากัน
    case "ข้าวหมูแดง": return 50;
    case "ผัดไทย": return 60;
    case "ต้มยำกุ้ง": return 120;
    default: return 0;
  }
}
function getSizeMultiplier(size) {
  switch (size) {
    case "ธรรมดา": return 1;
    case "พิเศษ": return 1.5;
    case "จัมโบ้": return 2;
    default: return 1;
  }
}
const orders = [
  { menu: "ผัดไทย", size: "พิเศษ", qty: 2 },
  { menu: "ข้าวมันไก่", size: "ธรรมดา", qty: 1 },
  { menu: "ข้าวหมูแดง", size: "จัมโบ้", qty: 1 },
  { menu: "ต้มยำกุ้ง", size: "ธรรมดา", qty: 1 },
  { menu: "พิซซ่า", size: "ธรรมดา", qty: 1 },
];
let total = 0;
for (const { menu, size, qty } of orders) {
  const price = getMenuPrice(menu) * getSizeMultiplier(size) * qty;
  total += price;
  console.log(`${menu} (${size}) x${qty} = ${price} บาท`);
}
console.log(`รวม ${total} บาท`);
