import { Mail, MapPin, Phone, Printer } from "lucide-react";
import contact from "@/settings/contact.json";
const contacts = [
  { label: "ایمیل", value: contact.email, icon: Mail, color: "email", link: contact.email && "mailto:" + contact.email },
  { label: "شماره تلفن", value: contact.phone, icon: Phone, color: "phone", link: contact.phone && "tel:" + contact.phone.replace(/\s/g, "") },
  { label: "فکس", value: contact.fax, icon: Printer, color: "fax", link: "" }
];
export function Footer() {
  return <footer className="footer" id="about" aria-labelledby="about-heading"><div className="wrap">
    <div className="footer-grid"><div className="about-copy">
      <div className="footer-kicker"><img src="/favicon.svg" alt="" width="33" height="33"/><h2 id="about-heading">درباره ما</h2></div>
      <h3>اداره آموزش و پرورش شهرستان صحنه</h3>
      <p>این فضای یادگیری برای دانش‌آموزان دبستانی صحنه طراحی شده است. جایی برای پیوند کتاب درسی، کنجکاوی کودک و راهنمایی آموزگار.</p>
      <address><MapPin size={18}/>{contact.address}</address>
    </div><div className="contact-side"><h3>راه‌های ارتباطی</h3>
      <div className="contact-rows">{contacts.map(c => {
        const details = <><span className="contact-icon"><c.icon size={18}/></span><span>{c.label}</span><small dir={c.value ? "ltr" : "rtl"}>{c.value || "هنوز درج نشده"}</small></>;
        return c.link ? <a key={c.color} className={"contact-row " + c.color} href={c.link}>{details}</a> : <div key={c.color} className={"contact-row " + c.color} tabIndex={0}>{details}</div>;
      })}</div>
    </div></div>
  </div></footer>;
}
