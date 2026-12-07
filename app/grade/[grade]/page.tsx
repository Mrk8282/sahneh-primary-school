import { notFound } from "next/navigation";
import { BookOpen, LibraryBig, MessagesSquare } from "lucide-react";
import { Breadcrumbs } from "@/components/school/breadcrumbs";
import { curriculumGuide, curriculumPages, fa, gradeColors, gradeName, gradeSubjects, lessonPath, slideCopy, subjects, validGrade } from "@/lib/school";

type Params = { params:Promise<{grade:string}> };
export async function generateMetadata({params}:Params) {
  const {grade} = await params;
  return { title: validGrade(grade) ? "درس‌های " + gradeName(Number(grade)) : "پایه پیدا نشد" };
}
export default async function GradePage({params}:Params) {
  const {grade:rawGrade} = await params;
  if (!validGrade(rawGrade)) notFound();
  const grade = Number(rawGrade);
  const lessons = gradeSubjects(grade);
  return <main className="wrap inner-page" id="main">
    <Breadcrumbs grade={grade}/>
    <section className="grade-banner" style={{background:gradeColors[grade-1]}}>
      <div><span className="grade-kicker"><BookOpen size={16}/>دورهٔ ابتدایی</span><h1>درس‌های {gradeName(grade)}</h1>
        <p>{slideCopy[grade-1].text}</p><span className="lesson-number"><MessagesSquare size={16}/>{fa(lessons.length)} درس با همیار اختصاصی</span>
      </div>
      <img className="grade-banner-art" src={"/art/grade-" + grade + ".webp"} alt="" width="220" height="220"/>
    </section>
    <div className="section-heading lesson-heading"><div><h2>درس موردنظرت را انتخاب کن</h2>
      <p>با باز کردن هر درس می‌توانی پرسش‌هایت را از همیار همان درس بپرسی.</p></div></div>
    <div className="lessons-grid">{lessons.map(id => {
      const s = subjects[id];
      return <a className="subject-card" key={id} href={lessonPath(grade,id)} aria-label={"ورود به همیار " + s.name + " " + gradeName(grade)}>
        <div className="subject-art" style={{background:s.color}}><img src={"/art/subjects/" + id + ".webp"} width="180" height="180" alt=""/></div>
        <div className="subject-label"><h3>{s.name}</h3><p>{s.description}</p></div>
      </a>;
    })}</div>
    <div className="source-note"><LibraryBig size={18}/><span>فهرست درس‌ها بر اساس برنامهٔ عمومی دورهٔ ابتدایی تنظیم شده است.</span>
      <a href={curriculumGuide + "#page=" + curriculumPages[grade-1]} target="_blank" rel="noopener noreferrer">راهنمای دورهٔ ابتدایی وزارت آموزش و پرورش</a></div>
  </main>;
}
