import { BookOpen, GraduationCap, LibraryBig } from "lucide-react";
import { Carousel } from "@/components/school/carousel";
import { Guide } from "@/components/school/guide";
import { Footer } from "@/components/school/footer";
import { fa, grades, gradeName, gradeSubjects, gradeColors, lessonPath } from "@/lib/school";

export default function Home() {
  return <>
    <main className="wrap home" id="main">
      <Carousel />
      <section className="grade-section" id="grades" aria-labelledby="grades-title">
        <div className="section-heading"><div className="section-title"><span className="section-symbol"><GraduationCap size={24}/></span>
          <div><h2 id="grades-title">پایه‌های تحصیلی</h2><p>پایه‌ات را انتخاب کن تا وارد درس‌های آن شوی.</p></div></div>
          <a className="catalog-link" href="https://chap.sch.ir/" target="_blank" rel="noopener noreferrer"><LibraryBig size={16}/>کتابخانهٔ درسی</a>
        </div>
        <div className="grades-grid">{grades.map((grade,i) =>
          <a key={grade} className="grade-card" href={lessonPath(grade)} aria-label={"ورود به درس‌های " + gradeName(grade)}>
            <div className="grade-art" style={{background:gradeColors[i]}}><img src={"/art/grade-" + grade + ".webp"} width="256" height="256" alt="" /></div>
            <div className="grade-label"><h3>{gradeName(grade)}</h3><span><BookOpen size={14}/>{fa(gradeSubjects(grade).length)} درس</span></div>
          </a>)}</div>
      </section>
      <Guide />
    </main>
    <Footer />
  </>;
}
