import { useEffect, useRef, useState } from "react";
import Brand from "./Logo.jsx";
import { motion } from "framer-motion";
import Reveal, { fadeUp, viewportOnce, EASE } from "./Reveal.jsx";

const DEFAULT_FEEDBACK = "We will reply by email with clear next steps after reviewing your enquiry.";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FOOTER_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#approach", label: "Process" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Footer({ subject, onSubjectChange, subjectTouched, onSubjectTouchedChange, onSubjectReset }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState({ name: "", email: "", subject: "", message: "" });
  const [feedback, setFeedback] = useState({ text: DEFAULT_FEEDBACK, state: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const resetTimer = useRef(null);

  useEffect(() => () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
  }, []);

  const rules = [
    {
      key: "name",
      value: name,
      inputId: "field-name",
      valid: name.trim().length >= 2,
      message: "Please enter your name (at least 2 characters).",
    },
    {
      key: "email",
      value: email,
      inputId: "field-email",
      valid: EMAIL_RE.test(email.trim()),
      message: "Please enter a valid email address, e.g. you@example.com.",
    },
    {
      key: "subject",
      value: subject,
      inputId: "field-subject",
      valid: subject.trim().length >= 3,
      message: "Please add a short subject (at least 3 characters).",
    },
    {
      key: "message",
      value: message,
      inputId: "field-message",
      valid: message.trim().length >= 10,
      message: "Please tell us a little more (at least 10 characters).",
    },
  ];

  const clearError = (key) => {
    setErrors((current) => (current[key] ? { ...current, [key]: "" } : current));
  };

  const validateField = (rule) => {
    setErrors((current) => ({ ...current, [rule.key]: rule.valid ? "" : rule.message }));
    return rule.valid;
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setBotcheck(false);
    onSubjectReset();
    setErrors({ name: "", email: "", subject: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending) return;

    let firstInvalid = null;
    rules.forEach((rule) => {
      if (!validateField(rule) && !firstInvalid) firstInvalid = rule;
    });
    if (firstInvalid) {
      setFeedback({ text: "Please check the highlighted fields and try again.", state: "error" });
      document.getElementById(firstInvalid.inputId)?.focus();
      return;
    }

    /* Honeypot filled = bot. Pretend success, send nothing. */
    if (botcheck) {
      resetForm();
      setFeedback({ text: "Thanks for reaching out. Your message has been sent successfully.", state: "success" });
      return;
    }

    const payload = { name: name.trim(), email: email.trim(), subject: subject.trim(), message: message.trim(), botcheck };
    setSending(true);
    setFeedback({ text: "Sending your enquiry securely…", state: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(result.message || "We could not send your enquiry just now. Please try again in a moment.");
      }
      resetForm();
      setFeedback({ text: "Thanks for reaching out. Your message has been sent. We will reply by email with clear next steps.", state: "success" });
      setSent(true);
      resetTimer.current = window.setTimeout(() => {
        setSent(false);
        setFeedback({ text: DEFAULT_FEEDBACK, state: "" });
      }, 6000);
    } catch (error) {
      setFeedback({
        text: error instanceof Error && error.message ? error.message : "Something went wrong. Please try again in a moment.",
        state: "error",
      });
    } finally {
      setSending(false);
    }
  };

  const fieldProps = (rule) => ({
    id: rule.inputId,
    "aria-invalid": errors[rule.key] ? true : undefined,
    "aria-describedby": `error-${rule.key}${rule.key === "message" ? " hint-message" : ""}`,
    onInput: () => clearError(rule.key),
    onBlur: () => { if (rule.value.trim() !== "") validateField(rule); },
  });

  return (
    <footer className="site-footer">
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="shell contact-grid">
          <Reveal className="contact-copy">
            <p className="kicker">Let’s talk / Tell us your goal</p>
            <h2 id="contact-title">Let’s <span>move.</span></h2>
            <p className="contact-lead">Have a project in mind, a visibility challenge, or an operation you would like to simplify? A few details here are enough for us to reply with something useful.</p>
            <ul className="contact-points">
              <li>One focused service, or a connected growth roadmap</li>
              <li>For startups, SMEs and established organizations</li>
              <li>Based in Indore, serving India &amp; worldwide, remote-first</li>
            </ul>
            <p className="contact-privacy">Your email address will only be used to reply to your enquiry.</p>
          </Reveal>

          <motion.form className="enquiry-form" id="contact-form" noValidate onSubmit={handleSubmit} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <motion.div className="form-row" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
              <motion.div className="field" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
                <label htmlFor="field-name">Your name</label>
                <input
                  {...fieldProps(rules[0])}
                  name="name" type="text" autoComplete="name" required minLength="2" maxLength="100"
                  placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)}
                />
                <p className="field-error" id="error-name" role="alert" hidden={!errors.name}>{errors.name}</p>
              </motion.div>
              <motion.div className="field" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
                <label htmlFor="field-email">Email address</label>
                <input
                  {...fieldProps(rules[1])}
                  name="email" type="email" autoComplete="email" required maxLength="254"
                  placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)}
                />
                <p className="field-error" id="error-email" role="alert" hidden={!errors.email}>{errors.email}</p>
              </motion.div>
            </motion.div>
            <motion.div className="field" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
              <label htmlFor="field-subject">Subject</label>
              <input
                {...fieldProps(rules[2])}
                name="subject" type="text" required minLength="3" maxLength="150"
                placeholder="What would you like to discuss?" value={subject}
                onChange={(e) => { onSubjectChange(e.target.value); onSubjectTouchedChange(true); }}
              />
              <p className="field-error" id="error-subject" role="alert" hidden={!errors.subject}>{errors.subject}</p>
            </motion.div>
            <motion.div className="field" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
              <label htmlFor="field-message">Message</label>
              <textarea
                {...fieldProps(rules[3])}
                name="message" required minLength="10" maxLength="5000" rows="5"
                placeholder="Tell us a little about your business and goals, and anything else that matters."
                value={message} onChange={(e) => setMessage(e.target.value)}
              />
              <p className="field-hint" id="hint-message">At least 10 characters. The more context you share, the more useful our reply.</p>
              <p className="field-error" id="error-message" role="alert" hidden={!errors.message}>{errors.message}</p>
            </motion.div>
            <input
              type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" aria-hidden="true"
              className="form-honeypot" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)}
            />
            <motion.div className="form-submit" variants={fadeUp} transition={{ duration: 0.55, ease: EASE }}>
              <p className={`form-feedback${feedback.state ? ` is-${feedback.state}` : ""}`} aria-live="polite">{feedback.text}</p>
              <button className="btn btn-primary" type="submit" id="contact-submit" disabled={sending}>
                {sending ? "Sending…" : sent ? "Message sent ✓" : <>Send message <span aria-hidden="true">↗</span></>}
              </button>
            </motion.div>
          </motion.form>
        </div>
      </section>

      <motion.div className="shell footer-bar" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.6, ease: EASE }}>
        <Brand />
        <nav className="footer-nav" aria-label="Footer navigation">
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>
        <p className="footer-tagline">Build. Grow. Lead.</p>
      </motion.div>
      <motion.div className="shell footer-bottom" variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} transition={{ duration: 0.6, delay: 0.1, ease: EASE }}>
        <span>© {new Date().getFullYear()} Business Mart · Backed by Metal-India LLP. All rights reserved.</span>
        <span>Indore, India · Worldwide</span>
      </motion.div>
    </footer>
  );
}
