"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronDown, Menu, X } from "lucide-react";
import { grades, gradeName, lessonPath } from "@/lib/school";

const links = [{ id: "home", name: "خانه", url: "/" }, { id: "grades", name: "پایه‌های تحصیلی", url: "/#grades" },
  { id: "guide", name: "همیار هوشمند", url: "/#guide" }, { id: "about", name: "درباره ما", url: "/#about" }];

export function Brand() {
  const isHome = usePathname() === "/";
  return <a className="brand" href="/" aria-label="خانهٔ آموزش و پرورش شهرستان صحنه">
    <img src="/favicon.svg" width="45" height="45" alt="" />
    <span><strong>آموزش و پرورش</strong><small>شهرستان صحنه</small>
      {isHome && <small>مدیریت دبستان شاهد امام حسین(ع)</small>}
    </span>
  </a>;
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState<"grades" | "nav" | null>(null);
  const [active, setActive] = useState("home");
  const head = useRef<HTMLElement>(null);
  const gradeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!head.current?.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu) return;
      setMenu(null);
      (menu === "grades" ? gradeButton : menuButton).current?.focus();
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); };
  }, [menu]);
  useEffect(() => {
    if (path !== "/") { setActive("grades"); return; }
    function check() {
      let current = "home";
      for (const link of links.slice(1)) {
        const rect = document.getElementById(link.id)?.getBoundingClientRect();
        if (rect && rect.top < window.innerHeight * .42) current = link.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) current = "about";
      setActive(current);
    }
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);
  return <header className="site-header" ref={head}>
    <div className="wrap nav-row">
      <Brand />
      <nav className="desktop-nav" aria-label="منوی اصلی">{links.map(link =>
        <a href={link.url} key={link.id} className={active === link.id ? "active" : ""} aria-current={active === link.id ? "location" : undefined}>{link.name}</a>)}</nav>
      <div className="header-actions">
        <div className="picker-wrap">
          <button type="button" className="picker-toggle" ref={gradeButton} aria-expanded={menu === "grades"} aria-controls="grade-picker" onClick={() => setMenu(menu === "grades" ? null : "grades")}>
            <BookOpen size={18} /><span>انتخاب پایه</span><ChevronDown size={14} />
          </button>
          {menu === "grades" && <nav id="grade-picker" className="popover grade-picker" aria-label="انتخاب پایه">
            {grades.map(g => <a key={g} href={lessonPath(g)} onClick={() => setMenu(null)}><img src={"/art/grade-" + g + ".webp"} alt="" />{gradeName(g)}</a>)}
          </nav>}
        </div>
        <button ref={menuButton} type="button" className="mobile-toggle" aria-label={menu === "nav" ? "بستن فهرست" : "باز کردن فهرست"} aria-expanded={menu === "nav"} aria-controls="mobile-nav" onClick={() => setMenu(menu === "nav" ? null : "nav")}>{menu === "nav" ? <X/> : <Menu/>}</button>
      </div>
      {menu === "nav" && <nav className="popover mobile-nav" id="mobile-nav" aria-label="منوی موبایل">{links.map(l => <a key={l.id} href={l.url} onClick={() => setMenu(null)}>{l.name}</a>)}</nav>}
    </div>
  </header>;
}
