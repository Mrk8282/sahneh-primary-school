import { isLesson } from "@/lib/school";
import { replyTo, type HistoryLine } from "@/lib/tutor";
import { tutorKey } from "@/lib/tutor-config";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
const maxBytes = 24000;
const respond = (body:object,status=200) => Response.json(body,{status,headers:{"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
async function readBody(req:Request) {
  if (Number(req.headers.get("content-length"))>maxBytes) throw new RangeError();
  const reader = req.body?.getReader();
  if (!reader) throw new Error();
  const decoder = new TextDecoder();
  let size = 0, json = "";
  for (;;) {
    const {value,done} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw new RangeError(); }
    json += decoder.decode(value,{stream:true});
  }
  return JSON.parse(json + decoder.decode());
}
export async function POST(req:Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return respond({message:"پرسش را از صفحهٔ همان درس بفرست."},403);
  if (!req.headers.get("content-type")?.includes("application/json")) return respond({message:"قالب پیام خوانا نیست."},415);
  let body;
  try { body = await readBody(req); } catch (err) {return respond({message:"پیام خوانا نیست یا بیش از اندازه بلند است."},err instanceof RangeError ? 413 : 400);}
  if (!body || typeof body!=="object" || !Number.isInteger(body.grade) || typeof body.subject!=="string" || !isLesson(body.grade,body.subject))
    return respond({message:"این درس در پایهٔ انتخاب‌شده وجود ندارد."},400);
  if (typeof body.question!=="string" || !body.question.trim() || body.question.length>600)
    return respond({message:"پرسش باید بین ۱ تا ۶۰۰ نویسه باشد."},400);
  const history:HistoryLine[] = [];
  if (Array.isArray(body.history)) {
    for (const m of body.history.slice(-4)) if (m && (m.role==="user" || m.role==="assistant") && typeof m.text==="string") history.push({role:m.role,text:m.text.slice(0,m.role==="user" ? 600 : 1200)});
  }
  return respond(await replyTo({grade:body.grade,subject:body.subject,question:body.question.trim(),history,
    topic:Number.isInteger(body.topic) && body.topic>=0 && body.topic<20 ? body.topic : undefined},tutorKey()));
}
