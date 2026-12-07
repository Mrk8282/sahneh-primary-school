"use client";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { BookOpen, Feather, LoaderCircle, MessageCircle, RotateCcw, Send, Sparkles } from "lucide-react";
import { fa, gradeName, gradeSubjects, lessonPath, subjects, type Subject } from "@/lib/school";

type Line = { id:number; role:"user" | "assistant"; text:string; topic?:number; quick?:string[]; mode?: string };
type Reply = { answer:string; mode:string; topic?:number; quick?:string[] };
export function TutorRoom({grade,subject,prompts,connected}:{grade:number;subject:Subject;prompts:string[];connected:boolean}) {
  const [messages,setMessages] = useState<Line[]>([]);
  const [draft,setDraft] = useState("");
  const [pending,setPending] = useState(false);
  const [error,setError] = useState("");
  const [clearPrompt,setClearPrompt] = useState(false);
  const lock = useRef(false);
  const cancel = useRef<AbortController | null>(null);
  const nextId = useRef(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const lesson = subjects[subject];
  const last = messages[messages.length-1];
  const followups = !pending && last?.role === "assistant" ? last.quick || [] : [];
  useEffect(() => () => cancel.current?.abort(), []);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages,pending]);
  async function send(text:string) {
    const question = text.trim();
    if (!question || question.length > 600 || lock.current) return;
    const controller = new AbortController();
    cancel.current = controller;
    lock.current = true;
    const previous = [...messages].reverse().find(m => m.role === "assistant");
    setPending(true); setError(""); setClearPrompt(false); setDraft("");
    setMessages(old => [...old, {id:++nextId.current,role:"user",text:question}]);
    try {
      const res = await fetch("/api/tutor",{method:"POST", headers:{"content-type":"application/json"},
        body:JSON.stringify({grade,subject,question,topic:previous?.topic,history:messages.slice(-4).map(m => ({role:m.role, text:m.text}))}), signal:controller.signal});
      const data = await res.json() as Partial<Reply> & {message?:string};
      if (!res.ok) throw new Error(data.message || "پاسخ دریافت نشد. دوباره تلاش کن.");
      if (typeof data.answer !== "string" || typeof data.mode !== "string") throw new Error("پاسخ کامل دریافت نشد. دوباره تلاش کن.");
      const reply = data as Reply;
      setMessages(old => [...old,{id:++nextId.current, role:"assistant", text:reply.answer, topic:reply.topic, quick:reply.quick, mode:reply.mode}]);
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof TypeError ? "ارتباط برقرار نشد. پس از وصل شدن، دوباره بفرست." : err instanceof Error ? err.message : "دریافت پاسخ ممکن نشد.");
      setDraft(question);
      setMessages(old => old.at(-1)?.role === "user" ? old.slice(0,-1) : old);
    } finally {
      if (cancel.current === controller) {lock.current = false; setPending(false);}
    }
  }
  function submit(e:FormEvent) { e.preventDefault(); void send(draft); }
  function enter(e:KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(draft); }
  }
  function reset() {
    cancel.current?.abort();cancel.current=null;lock.current=false;setMessages([]);setDraft("");setPending(false);setClearPrompt(false);setError("");input.current?.focus();
  }
  return <div className="tutor-layout">
    <aside className="class-side"><div className="side-title"><BookOpen size={19}/><h2>درس‌های {gradeName(grade)}</h2></div>
      <div className="side-list">{gradeSubjects(grade).map(id => <a key={id} className={id===subject ? "current" : ""} aria-current={id===subject ? "page" : undefined} href={lessonPath(grade,id)}>
        <img src={"/art/subjects/" + id + ".webp"} width="31" height="31" alt=""/>{subjects[id].name}</a>)}</div>
      <a className="subtle-link back-to-grade" href={lessonPath(grade)}>دیدن همهٔ درس‌های پایه</a>
    </aside>
    <section className="tutor-panel" aria-labelledby="room-title">
      <div className="room-head"><div className="room-id"><span style={{background:lesson.color}}><img src={"/art/subjects/"+subject+".webp"} width="56" height="56" alt=""/></span>
      <div><h1 id="room-title">همیار {lesson.name}</h1><p>{gradeName(grade)} ابتدایی</p></div></div>
      {!!messages.length && <button type="button" className="reset-button" title="گفت‌وگوی تازه" aria-label="شروع گفت‌وگوی تازه" onClick={() => setClearPrompt(true)}><RotateCcw size={17}/><span>گفت‌وگوی تازه</span></button>}</div>
      {clearPrompt && <div className="clear-prompt"><span>گفت‌وگوی این صفحه پاک شود؟</span><button type="button" onClick={reset}>پاک شود</button><button type="button" onClick={() => setClearPrompt(false)}>ادامهٔ گفت‌وگو</button></div>}
      <div className="room-log" ref={log} role="log" aria-live="polite" aria-relevant="additions" aria-label="پیام‌های گفت‌وگو">
        {messages.length===0 && <div className="tutor-welcome"><span className="tutor-spark"><Sparkles size={29}/></span>
          <h2>چه سؤالی از {lesson.name} داری؟</h2>
          <p>{connected ? "پرسش همین درس را بنویس یا با یکی از این پرسش‌ها شروع کن." : "در حالت تمرینی، یکی از موضوع‌های زیر را انتخاب کن یا پرسشت را دربارهٔ همان موضوع‌ها بنویس."}</p>
          <div className="prompt-list">{prompts.map(p => <button type="button" onClick={() => void send(p)} key={p}><MessageCircle size={16}/>{p}</button>)}</div>
        </div>}
        {messages.map(m => <div key={m.id} className={"message "+m.role}><span className="message-label">{m.role==="user" ? "پرسش تو" : m.mode==="model" ? "همیار هوشمند" : "همیار تمرینی"}</span><p>{m.text}</p></div>)}
        {pending && <p role="status" className="pending"><LoaderCircle size={17}/>همیار در حال پاسخ دادن است…</p>}
      </div>
      {followups.length>0 && <div className="followups">{followups.map(t => <button key={t} type="button" onClick={() => void send(t)}>{t}</button>)}</div>}
      <form className="composer" onSubmit={submit}>
        {error && <p role="alert" className="form-error">{error}</p>}
        <label className="sr-only" htmlFor="question">پرسش {lesson.name}</label>
        <div className="input-line"><textarea id="question" rows={2} ref={input} value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={enter}
          maxLength={600} placeholder={"پرسشت را دربارهٔ " + lesson.name + " بنویس…"} />
          <button className="send-button" aria-label="ارسال پرسش" type="submit" disabled={pending || !draft.trim()}><Send size={19}/><span>ارسال</span></button>
        </div>
        <div className="composer-foot"><small><Feather size={13}/>نام و شمارهٔ تماس را در پرسش ننویس.</small><small>{fa(draft.length)} / ۶۰۰</small></div>
      </form>
    </section>
  </div>;
}
