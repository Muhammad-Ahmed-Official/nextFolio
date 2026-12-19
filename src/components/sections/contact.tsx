"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { profileData } from "../../../constant";
import { trackEvent } from "@/lib/analytics";
import { useSectionTracking } from "@/hooks/useSectionTracking";

const empty = { name: "", email: "", subject: "", message: "" };
type Fields = typeof empty;

const validate = (v: Fields): Fields => ({
  name: v.name.trim() ? "" : "Enter your name",
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? "" : "Enter a valid email address",
  subject: v.subject.trim() ? "" : "Enter a subject",
  message: v.message.trim().length >= 10 ? "" : "Write at least 10 characters",
});

export default function Contact() {
  const sectionRef = useSectionTracking("Contact Section");
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Fields>(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const { email, phone, address } = profileData.contact;
  const [clock, setClock] = useState("");

  useEffect(() => {
    const read = () =>
      setClock(new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }).format(new Date()));
    read();
    const timer = setInterval(read, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) return;

    setStatus("sending");
    try {
      await axios.post("/api/send-mail", values);
      setStatus("sent");
      setValues(empty);
      trackEvent("Contact", "Form Submission", "Success");
    } catch {
      setStatus("failed");
    }
  };

  // Each field is one line of a letter: the words on the left, the blank on the right.
  const field = (key: keyof Fields, line: string, placeholder: string, type = "text") => {
    const props = {
      id: key,
      name: key,
      value: values[key],
      placeholder,
      className:
        "min-h-11 w-full border-b-2 border-line bg-transparent py-1.5 text-base outline-offset-4 transition-colors placeholder:text-muted/70 focus:border-accent aria-[invalid=true]:border-accent",
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValues((v) => ({ ...v, [key]: e.target.value })),
    };
    return (
      <div className="grid gap-x-6 gap-y-1 sm:grid-cols-[14rem_1fr]">
        <label htmlFor={key} className="pt-1.5 font-display text-lg font-semibold">{line}</label>
        <div>
          {key === "message" ? (
            <textarea rows={2} {...props} />
          ) : (
            <input type={type} autoComplete={key === "subject" ? "off" : key} {...props} />
          )}
          {errors[key] && <p id={`${key}-error`} className="mt-1 text-sm text-accent">{errors[key]}</p>}
        </div>
      </div>
    );
  };

  const details = [
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: Phone, label: "Phone", value: phone, href: `tel:${phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Based in", value: address },
  ];

  return (
    <section id="contact" ref={sectionRef} className="section">
      <div className="wrap">
        <h2 className="h2">Contact me about your next build</h2>

        <div className="mt-8 grid overflow-hidden rounded-3xl border border-line bg-surface lg:grid-cols-[20rem_1fr]">
          <div className="flex flex-col justify-between gap-3 bg-accent p-5 sm:gap-5 text-on-accent sm:p-8">
            <ul className="divide-y divide-on-accent/25">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4 py-2.5 first:pt-0">
                  <Icon className="mt-1 size-5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm">{label}</p>
                    {href ? (
                      <a href={href} className="flex min-h-11 items-center font-medium break-words underline decoration-transparent underline-offset-4 hover:decoration-current focus-visible:outline-on-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div>
              <p className="min-h-8 font-display text-2xl sm:min-h-10 sm:text-4xl font-semibold tabular-nums">{clock}</p>
              <p className="text-sm">My local time in Karachi</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3 p-5 sm:space-y-4 sm:p-8">
            <p className="font-display text-2xl font-semibold text-accent">Hi Ahmed,</p>
            {field("name", "My name is", "Your name")}
            {field("email", "Reply to me at", "you@company.com", "email")}
            {field("subject", "I want to talk about", "A project, a role, an idea")}
            {field("message", "Here are the details", "What are you building?")}
            <div className="grid gap-x-6 gap-y-3 sm:grid-cols-[14rem_1fr]">
              <div className="sm:col-start-2">
                <button type="submit" disabled={status === "sending"} className="btn-solid w-full cursor-pointer disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? "Sending message" : "Send message"}
                  <Send className="size-4" />
                </button>
                <p role="status" className="mt-2 text-sm empty:mt-0">
                  {status === "sent" && "Message sent. I will reply by email."}
                  {status === "failed" && `The message did not send. Email me at ${email} instead.`}
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
