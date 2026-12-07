import { ChevronLeft, Home } from "lucide-react";
import { gradeName, lessonPath, subjects, type Subject } from "@/lib/school";
export function Breadcrumbs({grade,subject}:{grade:number;subject?:Subject}) {
  return <nav className="breadcrumb" aria-label="مسیر صفحه">
    <a href="/" aria-label="خانه"><Home size={16}/><span>خانه</span></a><ChevronLeft size={14}/>
    {subject ? <><a href={lessonPath(grade)}>{gradeName(grade)}</a><ChevronLeft size={14}/><span aria-current="page">{subjects[subject].name}</span></> : <span aria-current="page">{gradeName(grade)}</span>}
  </nav>;
}
