import { BookOpenCheck, CircleHelp, Feather, MessageCircle, Sparkles } from "lucide-react";
import { lessonPath } from "@/lib/school";

const steps = [
  { icon: CircleHelp, title: "پرسشت را دقیق کن", text: "بگو کدام بخش درس را فهمیدی و کجا به راهنمایی نیاز داری." },
  { icon: Feather, title: "یک راهنمایی بخواه", text: "قدم بعدی یا یک مثال بخواه و خودت راه‌حل را ادامه بده." },
  { icon: BookOpenCheck, title: "پاسخ را بررسی کن", text: "جواب را با کتاب درسی بسنج و دربارهٔ بخش‌های مبهم از آموزگارت بپرس." }
];
export function Guide() {
  return <section id="guide" className="guide-section" aria-labelledby="guide-title">
    <div className="guide-intro">
      <span className="section-symbol"><Sparkles size={23} /></span>
      <h2 id="guide-title">با هوش مصنوعی چطور یاد بگیریم؟</h2>
      <p>ما در آموزش و پرورش شهرستان صحنه پیش‌گام استفادهٔ هدفمند از هوش مصنوعی در دبستان هستیم. همیار هر درس کمکت می‌کند سؤال دقیق‌تری بپرسی و جواب را خودت کشف کنی.</p>
      <div className="guide-steps">{steps.map(s => <div key={s.title}><s.icon size={19}/><span><strong>{s.title}</strong><small>{s.text}</small></span></div>)}</div>
    </div>
    <div className="sample-board">
      <div className="sample-card">
        <div className="sample-head"><img src="/art/subjects/science.webp" alt="" width="46" height="46"/><div><b>همیار علوم</b><small>نمونهٔ گفت‌وگو · پایه سوم</small></div></div>
        <p className="sample-question">چرا لباس خیس روی بند خشک می‌شود؟</p>
        <div className="sample-answer"><Sparkles size={16}/><p>آبِ روی لباس کم‌کم بخار می‌شود و به هوا می‌رود. فکر می‌کنی دو دستمال خیس، یکی در آفتاب و یکی در سایه، با هم خشک می‌شوند؟</p></div>
        <a href={lessonPath(3,"science")} className="sample-link"><MessageCircle size={16}/>پرسیدن از همیار علوم</a>
      </div>
    </div>
  </section>;
}
