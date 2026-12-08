import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/school/breadcrumbs";
import { TutorRoom } from "@/components/school/tutor-room";
import { gradeName, isLesson, subjects, validGrade } from "@/lib/school";
import { lessonEntries } from "@/lib/material";
import { tutorKey } from "@/lib/tutor-config";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
type Params = {params:Promise<{grade:string;subject:string}>};
export async function generateMetadata({params}:Params) {
  const {grade,subject} = await params;
  return {title:validGrade(grade) && isLesson(Number(grade),subject) ? "همیار " + subjects[subject].name + " " + gradeName(Number(grade)) : "درس پیدا نشد"};
}
export default async function Lesson({params}:Params) {
  const {grade:rawGrade,subject} = await params;
  const grade = Number(rawGrade);
  if (!validGrade(rawGrade) || !isLesson(grade,subject)) notFound();
  const prompts = lessonEntries(grade,subject).map(e => e.q);
  return <main id="main" className="wrap inner-page tutor-page"><Breadcrumbs grade={grade} subject={subject}/>
    <TutorRoom key={grade + "-" + subject} grade={grade} subject={subject} prompts={prompts} connected={Boolean(tutorKey())}/>
  </main>;
}
