import type { FormEvent } from "react";
import type { ContactMessage } from "../types";

type ContactProps = {
  onSendMessage?: (message: ContactMessage) => Promise<void>;
};

import { useState } from "react";
import SectionTitle from "../components/SectionTitle";
import { questions } from "../data/siteData";

function Contact({ onSendMessage }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [preview, setPreview] = useState<ContactMessage | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    setError("");
    setFeedback("");
    setPreview(null);

    if (name.trim().length < 2 || message.trim().length < 10) {
      setError(
        "Please enter your name and a message of at least 10 characters.",
      );
      return;
    }

    const formData = {
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
    };
    // The team can pass its real sending function as a prop.
    if (!onSendMessage) {
      setPreview(formData);
      setFeedback("Preview ready. Your message has not been sent.");
      return;
    }

    setSending(true);
    try {
      await onSendMessage(formData);
      setFeedback("Your message was submitted successfully.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError("Could not send your message. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="page-container pb-10 pt-14 text-center md:pt-20">
        <p className="eyebrow">GET IN TOUCH</p>
        <h1 className="mx-auto mt-5 max-w-3xl">
          Connect with our{" "}
          <span className="text-emerald-600">wellness team.</span>
        </h1>
        <p className="muted mx-auto mt-6 max-w-2xl">
          Have a question about a recipe, a workout, or your next step? Tell us
          what’s on your mind.
        </p>
        <p className="mx-auto mt-6 inline-block rounded-full bg-white px-5 py-2 text-xs text-emerald-800">
          A little support for your everyday routine
        </p>
      </section>

      <section className="page-container grid items-start gap-7 pb-14 lg:grid-cols-5">
        <div className="card lg:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl">Send us a direct message</h2>
              <p className="muted mt-2 text-sm">
                Choose a subject so your question is easy to understand.
              </p>
            </div>
            <span className="icon-box shrink-0" aria-hidden="true">
              ✉
            </span>
          </div>
          {!onSendMessage && (
            <p className="notice mt-5">
              This form currently previews your message. Delivery will be
              connected by the project team.
            </p>
          )}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name">Full name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  minLength={2}
                  maxLength={80}
                />
              </div>
              <div>
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  maxLength={160}
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-subject">Subject</label>
              <select
                id="contact-subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              >
                <option value="">Select an area of assistance…</option>
                <option>Recipes & nutrition</option>
                <option>Workout programs</option>
                <option>Account support</option>
                <option>General question</option>
              </select>
            </div>
            <div>
              <div className="flex items-center justify-between gap-3">
                <label htmlFor="contact-message">Message</label>
                <span className="muted text-xs" id="message-count">
                  {message.length} / 500
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                aria-describedby="message-count"
                placeholder="Tell us how we can help…"
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                minLength={10}
                maxLength={500}
              />
            </div>
            {error && (
              <p role="alert" className="error">
                {error}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button className="btn" disabled={sending}>
                {sending
                  ? "Sending…"
                  : onSendMessage
                    ? "Send message →"
                    : "Preview message →"}
              </button>
              <p className="muted text-xs">
                Please leave out sensitive information.
              </p>
            </div>
          </form>
          {feedback && (
            <p
              role="status"
              className="mt-5 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800"
            >
              {feedback}
            </p>
          )}
          {preview && (
            <div className="mt-4 rounded-xl border border-slate-200 p-4 text-sm">
              <h3 className="text-base">Message preview</h3>
              <p className="mt-3 break-words">
                <strong>From:</strong> {preview.name} · {preview.email}
              </p>
              <p className="mt-2">
                <strong>Subject:</strong> {preview.subject}
              </p>
              <p className="mt-3 whitespace-pre-wrap break-words">
                {preview.message}
              </p>
            </div>
          )}
        </div>

        <aside
          className="space-y-6 lg:col-span-2"
          aria-label="Contact information"
        >
          <section className="card">
            <h3>Our project location</h3>
            <div className="mt-5 rounded-xl bg-[#eef3ff] p-5 text-sm">
              <p className="font-bold">FitLife · Student web project</p>
              <p className="muted mt-2">
                An-Najah National University
                <br />
                Nablus, Palestine
              </p>
            </div>
            <a
              className="mt-4 flex min-h-32 items-center justify-center rounded-xl bg-[#e0ebf9] px-5 text-center text-sm font-bold text-emerald-800"
              href="https://www.google.com/maps/search/?api=1&query=An-Najah+National+University+Nablus"
              target="_blank"
              rel="noreferrer"
            >
              ⌖ View the university on Maps ↗
            </a>
          </section>
          <section className="card">
            <h3>Support & schedule</h3>
            <div className="mt-5 rounded-xl bg-[#eef3ff] p-5 text-sm">
              <p className="font-bold text-emerald-800">General questions</p>
              <p className="muted mt-2">
                Use the message form for recipes, workouts, or project
                questions.
              </p>
            </div>
            <div className="mt-3 rounded-xl bg-[#eef3ff] p-5 text-sm">
              <p className="font-bold">Sample support hours</p>
              <p className="muted mt-2">
                Monday – Friday
                <br />
                9:00 AM – 5:00 PM
              </p>
              <p className="muted mt-3 text-xs">
                Example details for the course demo.
              </p>
            </div>
          </section>
          <section className="card">
            <h3>Find a quick answer</h3>
            <p className="muted mt-3 text-sm">
              Wondering where to begin? Our common questions below are a good
              place to start.
            </p>
            <a className="text-link mt-4 inline-block text-sm" href="#faq">
              Read the questions ↓
            </a>
          </section>
        </aside>
      </section>

      <section id="faq" className="page-container pb-16">
        <SectionTitle
          label="A LITTLE HELP, RIGHT HERE"
          title="Frequently asked questions"
        />
        <div className="mx-auto max-w-3xl space-y-3">
          {questions.map((item) => (
            <details className="card py-5" key={item.question}>
              <summary className="font-bold">{item.question}</summary>
              <p className="muted mt-4 text-sm">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Contact;
