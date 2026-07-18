'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import InnerPage from '@/components/layout/InnerPage';
import { certificatesData } from '@/data/certificates';

export default function CertificatePage() {
  const [selectedId, setSelectedId] = useState(certificatesData[0]?.id);
  const selectedCertificate = certificatesData.find((certificate) => certificate.id === selectedId) ?? certificatesData[0];

  return (
    <InnerPage
      index="07"
      eyebrow="Certificates"
      title="Proof of continued practice."
      intro="Courses and credentials that document the skills I have explored beyond formal education."
    >
      <div className="certificate-layout">
        <div className="certificate-list" role="list" aria-label="Certificates">
          {certificatesData.map((certificate, index) => (
            <button
              type="button"
              key={certificate.id}
              className={`certificate-card${selectedCertificate?.id === certificate.id ? ' is-active' : ''}`}
              onClick={() => setSelectedId(certificate.id)}
              role="listitem"
            >
              <span className="certificate-image">
                <Image src={certificate.image} alt="" fill sizes="(max-width: 900px) 100vw, 38vw" />
              </span>
              <span className="certificate-copy">
                <span className="detail-number">{String(index + 1).padStart(2, '0')}</span>
                <strong>{certificate.title}</strong>
                <span>{certificate.issuer} · {certificate.date}</span>
              </span>
            </button>
          ))}
        </div>

        {selectedCertificate && (
          <aside className="certificate-detail">
            <span className="detail-label">Selected credential</span>
            <h2>{selectedCertificate.title}</h2>
            <p>{selectedCertificate.description}</p>
            <dl>
              <div><dt>Issuer</dt><dd>{selectedCertificate.issuer}</dd></div>
              <div><dt>Issued</dt><dd>{selectedCertificate.date}</dd></div>
              <div><dt>Credential ID</dt><dd>{selectedCertificate.credentialId}</dd></div>
            </dl>
            <a href={selectedCertificate.link} target="_blank" rel="noopener noreferrer" className="button-primary">
              View credential <ArrowUpRight size={16} />
            </a>
          </aside>
        )}
      </div>
    </InnerPage>
  );
}
