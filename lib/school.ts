export const gradeNames = ["اول", "دوم", "سوم", "چهارم", "پنجم", "ششم"] as const;
export const grades = [1, 2, 3, 4, 5, 6] as const;
export function fa(value: number, pad = 1) {
  return String(value).padStart(pad, "0").replace(/[0-9]/g, digit => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
}
export function gradeName(grade: number) {
  return "پایه " + gradeNames[grade - 1];
}
export function validGrade(value: string) {
  return /^[1-6]$/.test(value);
}
export const subjects = {
  persian: { name: "فارسی", description: "خواندن، شنیدن و کشف دنیای واژه‌ها", color: "#fbe5da" },
  writing: { name: "نگارش فارسی", description: "از نوشتن نخستین نشانه تا ساختن یک بند", color: "#f5e8d6" },
  math: { name: "ریاضی", description: "بازی با عددها، شکل‌ها و الگوها", color: "#e4e9ff" },
  science: { name: "علوم تجربی", description: "دیدن، آزمایش کردن و پرسیدن چرا", color: "#dcf0e2" },
  quran: { name: "آموزش قرآن", description: "آشنایی با خواندن و پیام‌های قرآن", color: "#dbefe8" },
  art: { name: "هنر", description: "بیان ایده‌ها با رنگ، شکل و تصویر", color: "#f8dfeb" },
  pe: { name: "تربیت‌بدنی", description: "حرکت، بازی و همکاری در یک تیم", color: "#e0eef9" },
  gifts: { name: "هدیه‌های آسمان", description: "گفت‌وگو درباره مهربانی و زندگی روزمره", color: "#fbecd0" },
  social: { name: "مطالعات اجتماعی", description: "شناختن مردم، مکان‌ها و زندگی جمعی", color: "#e4eddb" },
  research: { name: "تفکر و پژوهش", description: "ساختن پرسش و پیدا کردن شواهد", color: "#ece4f7" },
  technology: { name: "کار و فناوری", description: "طراحی، ساخت و آشنایی با ابزارها", color: "#dde9ef" }
} as const;
export type Subject = keyof typeof subjects;
const basics: Subject[] = ["persian", "writing", "math", "science", "quran", "art", "pe"];
export function gradeSubjects(grade: number): Subject[] {
  const list = [...basics];
  if (grade >= 2) list.push("gifts");
  if (grade >= 3) list.push("social");
  if (grade === 6) list.push("research", "technology");
  return list;
}
export function isLesson(grade: number, subject: string): subject is Subject {
  return grades.some(n => n === grade) && gradeSubjects(grade).includes(subject as Subject);
}
export function lessonPath(grade: number, subject?: Subject) {
  return "/grade/" + grade + (subject ? "/lesson/" + subject : "");
}
export const slideCopy = [
  { first: "پرسش‌های کوچک،", second: "کشف‌های بزرگ", text: "با اولین واژه‌ها و عددها دوست شو. از قصه‌های فارسی تا شگفتی‌های علوم، همیار هر درس کنارت است.", art: "/art/hero.webp", alt: "کرهٔ زمین، چند کتاب و تلسکوپی رو به آسمان پرستاره" },
  { first: "از بازی با عددها،", second: "تا ساختن قصه‌ها", text: "با چرتکه یک جمع تازه بساز و با واژه‌های تازه قصه بگو. هر جا کنجکاو شدی، از همیار همان درس بپرس.", art: "/art/scene-2.webp", alt: "چرتکهٔ رنگی، مکعب‌های شمارش و کتاب‌ها" },
  { first: "با دقت نگاه کن،", second: "شگفتی پیدا کن", text: "از برگ کوچک باغچه تا نقشهٔ محله، چیزهای زیادی برای کشف کردن داری. یکی را انتخاب کن و پرسشت را بپرس.", art: "/art/scene-3.webp", alt: "ذره‌بین و جوانه‌ای سبز کنار دفتر مشاهده" },
  { first: "یک نقشه بکش،", second: "راهی تازه بساز", text: "روی نقشه به سفر برو، الگوها را پیدا کن و برای آنچه در علوم می‌بینی، دلیل بیاور.", art: "/art/scene-4.webp", alt: "مدل سیاره‌ها، قطب‌نما و دفترچهٔ اکتشاف" },
  { first: "دقیق‌تر ببین،", second: "عمیق‌تر بپرس", text: "از دنیای کوچک زیر میکروسکوپ تا مسئله‌های چندمرحله‌ای، حدست را بگو و راه آزمودنش را پیدا کن.", art: "/art/scene-5.webp", alt: "میکروسکوپ و نمونه‌های علمی روی میز مطالعه" },
  { first: "از یک فکر تازه،", second: "تا یک اختراع", text: "ایده‌ات را در کار و فناوری بساز و در تفکر و پژوهش برای پرسش‌هایت شواهد پیدا کن.", art: "/art/scene-6.webp", alt: "تلسکوپ و ابزار طراحی زیر آسمان سیاره‌ها" }
];
export const gradeColors = ["#feecdc", "#dcf2e8", "#ebe2fc", "#dfecfc", "#ffeed0", "#fde3e7"];
export const curriculumGuide = "https://www.roshd.ir/Portals/15/PDF/ebtedaee%20.pdf";
export const curriculumPages = [66, 77, 91, 107, 123, 138];
