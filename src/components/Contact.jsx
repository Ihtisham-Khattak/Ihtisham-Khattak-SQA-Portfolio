import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Send } from "lucide-react";
import resumePDF from "../assets/Ihtisham_Khattak_SQA.pdf";
import Chapter from "./Chapter";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { trackEvent } from "../utils/analytics";
import "./Contact.css";

const INTENTS = [
  "Senior QA / Project Management",
  "QA Automation Audit",
  "AI & LLM Testing Project",
  "API, Security & Performance Testing",
];

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

const Contact = ({ contactInfo }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [status, setStatus] = useState(null);
  const [intent, setIntent] = useState(INTENTS[0]);
  const [senderName, setSenderName] = useState("");
  const [message, setMessage] = useState("");
  const [briefCopied, setBriefCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const onIntent = (event) => {
      const next = event.detail?.intent;
      if (next && INTENTS.includes(next)) setIntent(next);
    };
    window.addEventListener("qa-contact-intent", onIntent);
    return () => window.removeEventListener("qa-contact-intent", onIntent);
  }, []);

  const onCopy = useCallback(async () => {
    const ok = await copyText(contactInfo.email);
    setStatus(ok ? "copied" : "failed");
    trackEvent("copy_email");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(null), 2200);
  }, [contactInfo.email]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `[${intent}] Inquiry${senderName ? ` from ${senderName}` : ""}`;
    const body = [
      `Hi Ihtisham,`,
      ``,
      `Topic: ${intent}`,
      senderName ? `Name: ${senderName}` : null,
      ``,
      message.trim() || "I would like to discuss a QA / AI testing opportunity.",
    ]
      .filter((line) => line !== null)
      .join("\n");

    trackEvent("contact_submit", { intent });
    window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyBrief = async () => {
    const summary = `To: ${contactInfo.email}\nTopic: ${intent}${
      senderName ? `\nName: ${senderName}` : ""
    }\n\n${message.trim() || "I would like to discuss a QA / AI testing opportunity."}`;
    const ok = await copyText(summary);
    if (ok) {
      setBriefCopied(true);
      trackEvent("contact_copy_brief", { intent });
      window.setTimeout(() => setBriefCopied(false), 2200);
    }
  };

  const rows = [
    { label: "Email", value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    {
      label: "Phone",
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/[^+\d]/g, "")}`,
    },
    {
      label: "LinkedIn",
      value: "ihtisham-khattak",
      href: contactInfo.social.linkedin,
      external: true,
    },
    { label: "Location", value: contactInfo.location },
  ];

  return (
    <Chapter id="contact" labelledBy="contact-title" className="chapter-contact">
      <Reveal className="bezel">
        <div className="bezel-in closing">
          <div className="closing-copy">
            <h2 id="contact-title" className="closing-title">
              Let&apos;s build something <span className="tail">reliable together.</span>
            </h2>

            <button type="button" className="contact-email" onClick={onCopy}>
              <span>{contactInfo.email}</span>
              <span className="contact-copy" aria-hidden="true">
                {status === "copied" ? (
                  <Check size={18} strokeWidth={2} />
                ) : (
                  <Copy size={18} strokeWidth={1.75} />
                )}
              </span>
              <span className="sr-only">Copy email address to clipboard</span>
            </button>

            <div className="contact-toast" role="status" aria-live="polite">
              <AnimatePresence>
                {status && (
                  <motion.span
                    key={status}
                    className={`toast ${status === "failed" ? "is-error" : ""}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.25 }}
                  >
                    {status === "copied" ? "✓ Copied" : "Couldn't copy — select the address manually"}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <RevealGroup as="dl" className="sign-block">
              {rows.map(({ label, value, href, external }) => (
                <RevealItem key={label} className="sign-row">
                  <dt>{label}</dt>
                  <dd>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {value}
                        <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </RevealItem>
              ))}
              <RevealItem className="sign-row">
                <dt>Resume</dt>
                <dd>
                  <a
                    href={resumePDF}
                    download="Ihtisham_Khattak_Resume.pdf"
                    onClick={() => trackEvent("resume_download", { source: "contact" })}
                  >
                    Download PDF
                    <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </dd>
              </RevealItem>
            </RevealGroup>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} aria-label="Start a project or role inquiry">
            <p className="label-caps contact-form-kicker">Quick inquiry</p>
            <div className="contact-intents" role="group" aria-label="Inquiry topic">
              {INTENTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`intent-pill${intent === item ? " is-selected" : ""}`}
                  aria-pressed={intent === item}
                  onClick={() => setIntent(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <label className="contact-field">
              <span>Your name or company</span>
              <input
                type="text"
                name="name"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="e.g. Sarah · Acme AI"
                autoComplete="name"
              />
            </label>

            <label className="contact-field">
              <span>Project or role details</span>
              <textarea
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your stack, testing goals, or timeline..."
              />
            </label>

            <div className="contact-form-actions">
              <button type="submit" className="btn btn-primary">
                <span className="btn-label">
                  <Send size={15} strokeWidth={1.8} aria-hidden="true" />
                  Send via Email
                </span>
              </button>
              <button type="button" className="btn btn-ghost" onClick={handleCopyBrief}>
                {briefCopied ? "✓ Brief Copied" : "Copy Brief"}
              </button>
            </div>
          </form>
        </div>
      </Reveal>
    </Chapter>
  );
};

export default Contact;
