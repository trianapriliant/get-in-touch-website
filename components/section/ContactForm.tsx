import { ArrowUpRight, Mail } from 'lucide-react';

export default function ContactForm() {
  return (
    <section id="contact" className="contact-section section-block" aria-labelledby="contact-title">
      <div className="section-shell contact-grid">
        <div className="contact-copy">
          <span className="section-index">04 / Contact</span>
          <h2 id="contact-title">Have something worth making?</h2>
          <p>
            Tell me what you are building, where it currently stands, and what a
            successful outcome looks like. I&apos;ll reply with a thoughtful next step.
          </p>
          <a href="mailto:trianaprilinto3@gmail.com" className="contact-email">
            <Mail size={17} /> trianaprilinto3@gmail.com
          </a>
        </div>

        <form action="https://formspree.io/f/xldbdjzj" method="POST" className="contact-form">
          <label>
            <span>Name</span>
            <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>
            <span>Project</span>
            <textarea name="message" rows={5} placeholder="A little about the idea, scope, and timeline…" required />
          </label>
          <button type="submit" className="button-primary form-submit">
            Send project note <ArrowUpRight size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
