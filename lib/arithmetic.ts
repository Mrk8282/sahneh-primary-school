import {normalize} from "./persian";

const numberWords:Record<string,number> = {صفر:0,یک:1,دو:2,سه:3,چهار:4,پنج:5,شش:6,هفت:7,هشت:8,نه:9,ده:10,یازده:11,دوازده:12,سیزده:13,چهارده:14,پانزده:15,شانزده:16,هفده:17,هجده:18,نوزده:19,بیست:20,سی:30,چهل:40,پنجاه:50,شصت:60,هفتاد:70,هشتاد:80,نود:90,صد:100};
const digitFormat = new Intl.NumberFormat("fa-IR",{useGrouping:false,maximumFractionDigits:6});
const fmt = (v:number) => digitFormat.format(v);
const signs:Record<string,string> = {"+":"+","-":"−","*":"×","/":"÷"};

function expressionFrom(text:string) {
  let s = normalize(text).replace(/[؟?!=،]/g," ").trim()
    .replace(/^(?:سلام\s+)?(?:(?:لطفا|حاصل|جواب|نتیجه|عبارت|بگو|مقدار)(?:\s+|$))+/,"")
    .replace(/\s*(?:(?:رو|را|برام|چند|چنده|چقدر|چقدره|میشه|میشود|می شود|می شه|حساب کن|بنویس|بگو|است|چیست|چیه|بده)(?:\s+|$))+$/,"")
    .trim().replace(/ضرب\s+در|ضربدر|[×x]/g," * ").replace(/تقسیم\s+بر|تقسیم بر|تقسیم|÷/g," / ")
    .replace(/به\s*علاوه|بعلاوه|به اضافه/g," + ").replace(/منهای|منها|[−–]/g," - ").replace(/٫/g,".");
  s = s.split(/\s+/).map(w => Object.hasOwn(numberWords,w) ? String(numberWords[w]) : w).join(" ").trim();
  if (!/^[\d\s.()+*/-]{3,85}$/.test(s) || !/[+*/-]/.test(s) || /\d\s+\d/.test(s)) return null;
  const tokens = s.match(/(?:\d+(?:\.\d+)?|[()+*/-])/g);
  if (!tokens || tokens.join("") !== s.replace(/\s/g,"") || tokens.length > 36) return null;
  return tokens;
}
export function arithmeticAnswer(question:string,grade:number):string | null {
  const tokens = expressionFrom(question);
  if (!tokens) return null;
  if (grade === 1 && tokens.some(t => t==="*" || t==="/" || t.includes("."))) return "در ریاضی پایه اول، جمع و کم‌کردن را با شمردن تمرین می‌کنیم. مثلاً ۶ + ۳ را بفرست تا با هم حل کنیم.";
  let pos = 0;
  type Step = {a:number;b:number;op:string;result:number};
  const steps:Step[] = [];
  function factor():number {
    const t = tokens![pos++];
    if (t === "-") return -factor();
    if (t === "+") return factor();
    if (t === "(") {
      const n = sum();
      if (tokens![pos++] !== ")") throw new Error("syntax");
      return n;
    }
    if (!t || !/^\d/.test(t) || Number(t) > 1e9) throw new Error("syntax");
    return Number(t);
  }
  function calculate(a:number, op:string, b:number) {
    if (op==="/" && b===0) throw new Error("zero");
    const result = op==="+" ? a+b : op==="-" ? a-b : op==="*" ? a*b : a/b;
    if (!Number.isFinite(result) || Math.abs(result)>1e10) throw new Error("size");
    steps.push({a,b,op,result});
    return result;
  }
  function product():number {
    let n = factor();
    while (tokens![pos]==="*" || tokens![pos]==="/") { const op=tokens![pos++]; n=calculate(n,op,factor()); }
    return n;
  }
  function sum():number {
    let n = product();
    while (tokens![pos]==="+" || tokens![pos]==="-") { const op=tokens![pos++]; n=calculate(n,op,product()); }
    return n;
  }
  try {
    const result = sum();
    if (pos!==tokens.length || !steps.length) return null;
    const first = steps[0];
    let guide = "از داخل پرانتز شروع کن. ضرب و تقسیم را پیش از جمع و تفریق انجام بده.";
    if (steps.length===1) {
      if (first.op==="+" && first.b>=0) guide = "از " + fmt(first.a) + " شروع کن و " + fmt(first.b) + " واحد جلو برو.";
      else if(first.op==="-" && first.b>=0) guide = "روی محور عددها از " + fmt(first.a) + " شروع کن و " + fmt(first.b) + " واحد به چپ برو.";
      else if(first.op==="*" && Number.isInteger(first.a) && first.a>0) guide = fmt(first.a) + " گروهِ " + fmt(first.b) + "تایی را در نظر بگیر. جمعِ گروه‌ها حاصل ضرب را می‌دهد.";
      else if(first.op==="/" && Number.isInteger(first.b) && first.b>0) guide = "تصور کن " + fmt(first.a) + " واحد را به " + fmt(first.b) + " سهم برابر تقسیم می‌کنی.";
      else guide = "این عبارت را یک مرحله حساب می‌کنیم.";
    }
    const lines = steps.map(s => {
      const rounded = Math.abs(s.result - Number(s.result.toFixed(6))) > 1e-10;
      return "\u2066" + fmt(s.a) + " " + signs[s.op] + " " + fmt(s.b) + (rounded ? " ≈ " : " = ") + fmt(s.result) + "\u2069";
    });
    return guide + "\n" + lines.join("\n") + (steps.length>1 ? "\nآخرین عدد، حاصل این عبارت است." : "");
  } catch (err) {
    if (err instanceof Error && err.message==="zero") return "تقسیم بر صفر تعریف نشده است. در تقسیم، دنبال عددی می‌گردیم که در مقسوم‌علیه ضرب شود و مقسوم را بسازد. ضرب هر عدد در صفر همیشه صفر است.";
    return null;
  }
}
