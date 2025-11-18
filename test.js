const {
  daysUntil,
  calculateDays,
  getCountdown,
  nextBirthday,
} = require("./index.js");

console.log("📆 Days Until - Demo\n");
console.log("=".repeat(60));

console.log("\n📅 FUTURE EVENTS:\n");

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
console.log(daysUntil(tomorrow, "Meeting"));

const nextWeek = new Date();
nextWeek.setDate(nextWeek.getDate() + 7);
console.log(daysUntil(nextWeek, "Project deadline"));

const christmas = new Date(new Date().getFullYear(), 11, 25);
if (christmas < new Date()) {
  christmas.setFullYear(christmas.getFullYear() + 1);
}
console.log(daysUntil(christmas, "Christmas"));

console.log(daysUntil("2026-01-01", "New Year 2026"));

console.log("\n⏮️  PAST EVENTS:\n");

const yesterday = new Date();
yesterday.setDate(yesterday.getDate() - 1);
console.log(daysUntil(yesterday, "Yesterday's meeting"));

const lastMonth = new Date();
lastMonth.setDate(lastMonth.getDate() - 30);
console.log(daysUntil(lastMonth, "Last month's event"));

console.log("\n🎂 BIRTHDAY COUNTDOWN:\n");
console.log(nextBirthday("2000-06-15"));

console.log("\n📊 DETAILED COUNTDOWN:\n");
const countdown = getCountdown("2025-12-31");
console.log(`Target: ${countdown.targetDate}`);
console.log(`Days: ${countdown.days}`);
console.log(`Is Future: ${countdown.isFuture}`);
