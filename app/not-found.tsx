import { BookOpen } from "lucide-react";
export default function NotFound(){
 return <main id="main" className="wrap not-found"><span className="section-symbol"><BookOpen size={24}/></span><h1>این کلاس پیدا نشد</h1><p>برای پیدا کردن درس، از فهرست پایه‌های ابتدایی شروع کن.</p><a href="/#grades" className="button teal">دیدن پایه‌ها</a></main>;
}
