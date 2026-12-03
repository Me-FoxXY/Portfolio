import { useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import { profile, linkedinReady, resumeReady } from "../data/profile";

const GITHUB = profile.github;
const EMAIL = profile.email;

// Web3Forms access key from .env file (VITE_WEB3FORMS_ACCESS_KEY)
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

type Status = "idle" | "sending" | "sent" | "draft" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [ref, inView] = useInView<HTMLDivElement>();
  const rev = inView ? " is-revealed" : "";

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get("name") as string)?.trim();
    const email = (formData.get("email") as string)?.trim();
    const message = (formData.get("message") as string)?.trim();

    if (!name || !email || !message) {
      setStatus("error");
      setError("Please fill in all fields before sending.");
      return;
    }

    // Check if Web3Forms key is configured (and not the default placeholder)
    const isConfigured =
      ACCESS_KEY &&
      ACCESS_KEY !== "your-web3forms-access-key-here" &&
      ACCESS_KEY !== "your_web3forms_access_key_here";

    if (!isConfigured) {
      // Fallback: Open mailto client directly with filled fields
      const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${name}`
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      window.open(mailtoUrl, "_blank");

      setStatus("draft");
      window.setTimeout(() => setStatus("idle"), 5000);
      return;
    }

    setStatus("sending");
    setError("");

    formData.append("access_key", ACCESS_KEY);
    formData.append("subject", `New message from ${name} via Portfolio`);
    formData.append("from_name", name);
    formData.append("replyto", email);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      if (json.success) {
        setStatus("sent");
        form.reset();
        window.setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setError(json.message || "Failed to deliver message. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Opening your default mail client instead…");
      const mailtoUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
        `Portfolio Message from ${name}`
      )}&body=${encodeURIComponent(message)}`;
      window.location.href = mailtoUrl;
    }
  };

  const buttonLabel =
    status === "sending"
      ? "Sending Message…"
      : status === "draft"
      ? "Email Draft Opened"
      : status === "sent"
      ? "Message Sent Successfully ✓"
      : "Send Message →";

  return (
    <section className="section" id="contact" style={{ borderBottom: "none" }}>
      <div className="wrap">
        <div className="contact-grid" ref={ref}>
          <div className={"contact-intro reveal-section" + rev}>
            <h2>
              Let's build something <em>worth keeping.</em>
            </h2>
            <p>
              Open to full-time roles, freelance projects, and long-term
              collaborations. I bring technical rigor and aesthetic sensibility
              to every engagement.
            </p>

            <div className="contact-email-container">
              <a href={`mailto:${EMAIL}`} className="contact-email hov">
                {EMAIL}
              </a>
              <button
                type="button"
                className="copy-email-btn hov"
                onClick={handleCopyEmail}
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copied ? "Copied! ✓" : "Copy"}
              </button>
            </div>

            <div className="socials">
              <a
                href={GITHUB}
                className="hov"
                target="_blank"
                rel="noopener noreferrer"
              >
                Github ↗
              </a>
              {linkedinReady && (
                <a
                  href={profile.linkedin}
                  className="hov"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              )}
              {resumeReady && (
                <a
                  href={profile.resume}
                  className="hov"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Résumé ↗
                </a>
              )}
            </div>
          </div>

          <form
            className={"contact-form reveal-section reveal-d2" + rev}
            ref={formRef}
            onSubmit={onSubmit}
            noValidate
          >
            {/* Honeypot spam trap */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: "none" }}
            />

            <div className="form-field">
              <label htmlFor="f-name">Name</label>
              <input
                type="text"
                id="f-name"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                required
                maxLength={100}
              />
            </div>

            <div className="form-field">
              <label htmlFor="f-email">Email</label>
              <input
                type="email"
                id="f-email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                required
                maxLength={150}
              />
            </div>

            <div className="form-field">
              <label htmlFor="f-msg">Message</label>
              <textarea
                id="f-msg"
                name="message"
                placeholder="Tell me about your project, idea, or role…"
                required
                maxLength={2000}
              />
            </div>

            <button
              type="submit"
              className={
                "form-submit hov" + (status === "sent" ? " is-sent" : "")
              }
              disabled={status === "sending"}
            >
              {buttonLabel}
            </button>

            {status === "sent" && (
              <p className="form-note form-note-success">
                Thank you! Your message has been sent. I'll get back to you shortly.
              </p>
            )}

            {status === "draft" && (
              <p className="form-note" role="status">Your email app opened a draft. Send it there to complete your message.</p>
            )}

            {status === "error" && (
              <p className="form-note form-note-error">{error}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
