export function plainDigits(s:string) {
  return s.replace(/[۰-۹]/g, c => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[٠-٩]/g, c => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));
}
export function normalize(s:string) {
  return plainDigits(s).toLowerCase().replace(/ي|ى/g,"ی").replace(/ك/g,"ک")
    .replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/\u200c/g," ")
    .replace(/\s+/g," ").trim();
}
export function hasContact(s:string) {
  const text = plainDigits(s);
  return /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(text) || /(?:^|\D)(?:0|\+98|0098)9(?:[\s-]*\d){9}(?!\d)/.test(text);
}

const stop = new Set(normalize("از با به در روی یا و که را رو من تو ما چرا چه چی چیه چیست کی کجا چطوری چطور چگونه کدام می کنم کنیم کنم شود شود شوند کنیم چیست مثال بده بزن لطفا درمورد درباره دربارهٔ توضیح برام برای است هست هستش کرد کن چیه فرق بین یک این آن هم چه چیزی خیلی اگر آیا های ها میشه میشود چیه یعنی بگو بهت به چه کمک لطفاً یه").split(" "));
export function terms(s:string) {
  const words = normalize(s).replace(/[^\p{L}\p{N} ]/gu," ").split(/\s+/);
  return new Set(words.filter(w => w.length > 1 && !stop.has(w)).map(w => w.length > 4 ? w.replace(/هایی$|های$|ها$/,"") : w));
}
