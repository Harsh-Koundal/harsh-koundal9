'use client';

import {useState} from 'react';
import Image from 'next/image';
import {ArrowUpRight, Award, ChevronDown} from 'lucide-react';
import {certifications} from '@/data/portfolio';
import {SectionHeading} from './section-heading';
import {TechIcon} from './tech-icon';

const initialCount = 6;

export function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certifications : certifications.slice(0, initialCount);

  return (
    <section id="certifications" className="section shell" aria-labelledby="certifications-title">
      <SectionHeading id="certifications-title" label="Credentials" title="Professional" accent="Certifications"/>
      <div className="certification-grid">
        {visible.map(credential => (
          <article className="certification-card" key={credential.id}>
            <header className="certification-bar mono" aria-hidden="true">
              <span className="certification-lights"><i/><i/><i/></span>
              <span>{credential.id}.cert</span>
            </header>
            <div className="certification-content">
              <div className="certification-preview">
                {credential.image
                  ? <Image src={credential.image} alt={`${credential.title} certificate`} fill sizes="(max-width: 450px) 90vw, 375px"/>
                  : <span className="certification-issuer-icon"><TechIcon name={credential.issuer} size={50} fallback={Award}/></span>}
              </div>
              <p className="certification-meta"><span>{credential.issuer}</span><time dateTime={credential.dateTime}>{credential.issued}</time></p>
              <h3>{credential.title}</h3>
              <p>{credential.type}</p>
              {credential.credentialUrl && <a className="text-link" href={credential.credentialUrl} aria-label={`View credential for ${credential.title} (PDF)`} target="_blank" rel="noreferrer">View credential <ArrowUpRight size={16} aria-hidden="true"/></a>}
            </div>
          </article>
        ))}
      </div>
      {visible.length < certifications.length && (
        <div className="project-pagination">
          <button className="button secondary" type="button" onClick={() => setShowAll(true)}>
            Show more certificates <ChevronDown size={16} aria-hidden="true"/>
          </button>
        </div>
      )}
    </section>
  );
}
