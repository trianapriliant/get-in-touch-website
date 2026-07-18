import { ArrowUp } from 'lucide-react';
import Link from 'next/link';

const profileLinks = [
  { label: 'GitHub', href: 'https://github.com/trianapriliant' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/trianaprilianto3' },
  { label: 'Instagram', href: 'https://instagram.com/trianapriliant' },
  { label: 'X / Twitter', href: 'https://x.com/trianapril12' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-grid">
        <div>
          <span className="footer-mark">TA / 26</span>
          <p>Independent designer and developer working from Indonesia.</p>
        </div>
        <div className="footer-links">
          {profileLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
        <div className="footer-links secondary">
          <Link href="/experience">Experience</Link>
          <Link href="/education">Education</Link>
          <Link href="/certificate">Certificates</Link>
          <Link href="/projects-ongoing">Ongoing</Link>
        </div>
        <a href="#top" className="back-to-top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
      <div className="section-shell footer-bottom">
        <span>© {new Date().getFullYear()} Trian Aprilianto</span>
        <span>Designed with intent. Built with care.</span>
      </div>
    </footer>
  );
}
