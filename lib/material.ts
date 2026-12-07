import { lessonMaterial } from "./lesson-material.js";
import type { Subject } from "./school";
export type Entry = { q:string; keys:string[]; a:string; practice:string; hint:string };
const materials: Record<string, Partial<Record<Subject,Entry[]>>> = lessonMaterial;
export function lessonEntries(grade:number, subject:Subject): Entry[] {
  return materials[String(grade)]?.[subject] || [];
}
