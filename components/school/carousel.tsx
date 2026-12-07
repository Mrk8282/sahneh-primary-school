"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, TouchEvent } from "react";
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, Pause, Play } from "lucide-react";
import { fa, gradeName, grades, lessonPath, slideCopy } from "@/lib/school";

const duration = 60_000;
type Position = { index: number; old: number | null; direction: number; epoch: number };

export function Carousel() {
  const [slide, setSlide] = useState<Position>({ index: 0, old: null, direction: 1, epoch: 0 });
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const touch = useRef<{ x:number; y:number } | null>(null);
  const select = useCallback((next: number, direction: number) => {
    setSlide(prev => {
      const index = (next + slideCopy.length) % slideCopy.length;
      if (index === prev.index) return prev;
      return { index, old: prev.index, direction, epoch: prev.epoch + 1 };
    });
  }, []);
  const step = (direction: number) => select(slide.index + direction, direction);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  useEffect(() => {
    if (paused || !visible) return;
    const timer = window.setTimeout(() => select(slide.index + 1, 1), duration);
    return () => window.clearTimeout(timer);
  }, [slide.index, paused, visible, select]);
  useEffect(() => {
    if (slide.old === null) return;
    const timer = window.setTimeout(() => setSlide(s => ({ ...s, old: null })), 800);
    return () => window.clearTimeout(timer);
  }, [slide.epoch, slide.old]);
  function keyboard(e: KeyboardEvent) {
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      if (e.key === "Home") select(0, -1);
      else if (e.key === "End") select(5, 1);
      else step(e.key === "ArrowLeft" ? 1 : -1);
    }
  }
  function finishSwipe(e: TouchEvent) {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx > 0 ? 1 : -1);
  }
  const c = slideCopy[slide.index];
  const grade = slide.index + 1;
  const degree = slide.direction > 0 ? 58 : -58;
  return <section aria-label="گردونهٔ پایه‌های ابتدایی" aria-roledescription="اسلایدر" className="hero" onKeyDown={keyboard}
    style={{ "--orbit-start": degree + "deg", "--orbit-end": -degree + "deg" } as CSSProperties}>
    <div className="hero-main" onTouchStart={e => {touch.current = { x:e.touches[0].clientX, y:e.touches[0].clientY };}} onTouchEnd={finishSwipe}>
      <div className="hero-sky" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/></div>
      <div className="hero-art">
        {slide.old !== null && <div className="scene leaving" key={"out-" + slide.epoch}><img src={slideCopy[slide.old].art} alt="" /></div>}
        <div className={"scene" + (slide.epoch ? " arriving" : "")} key={"in-" + slide.epoch}>
          <img src={c.art} alt={c.alt} width={960} height={640} fetchPriority="high" />
        </div>
      </div>
      <div className="hero-copy" key={grade} aria-live={paused ? "polite" : "off"}>
        <span className="hero-tag"><GraduationCap size={17} />{gradeName(grade)} ابتدایی</span>
        <h1>{c.first}<br/><em>{c.second}</em></h1>
        <p>{c.text}</p>
        <a className="button mint" href={lessonPath(grade)}><BookOpen size={19} />ورود به درس‌های {gradeName(grade)}</a>
      </div>
    </div>
    <div className="carousel-bar">
      <div className="page-indicators">
        <span className="slide-count" dir="ltr"><b>{fa(grade, 2)}</b><i>/</i>{fa(6,2)}</span>
        <div className="slide-dots" aria-label="انتخاب اسلاید">{grades.map((g, i) =>
          <button key={g} type="button" aria-label={"نمایش اسلاید " + gradeName(g)} aria-pressed={i === slide.index}
            onClick={() => select(i, i >= slide.index ? 1 : -1)}><span/></button>)}</div>
      </div>
      <div className="slider-controls">
        <button type="button" className="autoplay" aria-label={paused ? "ادامهٔ چرخش خودکار اسلایدها" : "توقف چرخش خودکار اسلایدها"} title={paused ? "ادامهٔ پخش" : "توقف پخش"} onClick={() => setPaused(p => !p)}>
          {paused ? <Play size={14}/> : <Pause size={14}/>}<span>{paused ? "پخش متوقف است" : "هر ۱ دقیقه"}</span>
        </button>
        <span className="controls-divider" />
        <button type="button" className="arrow-control" aria-label="اسلاید قبلی" onClick={() => step(-1)}><ChevronRight size={21} /></button>
        <button type="button" className="arrow-control" aria-label="اسلاید بعدی" onClick={() => step(1)}><ChevronLeft size={21} /></button>
      </div>
    </div>
  </section>;
}
