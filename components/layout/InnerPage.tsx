import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Footer from '@/components/layout/Footer';
import NavBar from '@/components/layout/NavBar';

type InnerPageProps = {
  index: string;
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
};

export default function InnerPage({ index, eyebrow, title, intro, children }: InnerPageProps) {
  return (
    <div id="top" className="portfolio-shell detail-page">
      <NavBar />
      <main>
        <header className="detail-hero">
          <div className="section-shell">
            <Link href="/" className="detail-back">
              <ArrowLeft size={15} /> Back home
            </Link>
            <div className="detail-heading-grid">
              <div>
                <span className="section-index">{index} / {eyebrow}</span>
                <h1>{title}</h1>
              </div>
              <p>{intro}</p>
            </div>
          </div>
        </header>
        <section className="detail-content">
          <div className="section-shell">{children}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
