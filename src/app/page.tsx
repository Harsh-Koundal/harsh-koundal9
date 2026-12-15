import type {Metadata} from 'next';
import {Award} from 'lucide-react';
import {Hero} from '@/components/hero';
import {MotionSetup, Nav} from '@/components/interactions';
import {Contact} from '@/components/contact';
import {Projects} from '@/components/projects';
import {ProjectShowreel} from '@/components/project-showreel';
import {Experience} from '@/components/experience';
import {About} from '@/components/about';
import {TechnologyStack} from '@/components/technology-stack';
import {SectionHeading} from '@/components/section-heading';
import {EngineeringToolbox} from '@/components/engineering-toolbox';
import {Certifications} from '@/components/certifications';
import {AcademicBackground} from '@/components/academic-background';
import {SiteFooter} from '@/components/site-footer';
import {achievements, personal} from '@/data/portfolio';
import {siteUrl} from '@/lib/site-url';

const title = `${personal.name} | Software Engineer | Backend & Full Stack Developer`;
const description = 'Harsh Koundal is a backend-focused software engineer specializing in Node.js, TypeScript, PostgreSQL, Redis, scalable REST APIs, and full-stack development.';
const image = {
  url: '/images/harsh-koundal-software-engineer.jpg',
  width: 1200,
  height: 630,
  alt: 'Harsh Koundal, Software Engineer · Backend and full-stack development',
};

export const metadata: Metadata = {
  title: {absolute: title},
  description,
  alternates: {canonical: siteUrl},
  robots: {index:true, follow:true, googleBot:{index:true, follow:true, 'max-image-preview':'large', 'max-snippet':-1, 'max-video-preview':-1}},
  openGraph: {type:'website', url:siteUrl, siteName:personal.name, locale:'en_IN', title, description, images:[image]},
  twitter: {card:'summary_large_image', title, description, images:[image]},
};

const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;
const profile = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}#profile`,
      url: siteUrl,
      name: title,
      description,
      inLanguage: 'en',
      isPartOf: {'@id':websiteId},
      mainEntity: {'@id':personId},
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteUrl,
      name: personal.name,
      inLanguage: 'en',
      author: {'@id':personId},
    },
    {
      '@type': 'Person',
      '@id': personId,
      url: siteUrl,
      name: personal.name,
      jobTitle: 'Software Engineer',
      description: personal.title,
      image: new URL(image.url, siteUrl).href,
      sameAs: Object.values(personal.socials),
      knowsAbout: ['Node.js', 'TypeScript', 'Express.js', 'REST APIs', 'PostgreSQL', 'MongoDB', 'Redis', 'React.js', 'Docker'],
    },
  ],
};

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile).replaceAll('<','\\u003c')}}/>
    <a className="skip" href="#main">Skip to content</a>
    <Nav/>
    <main id="main" tabIndex={-1}>
      <Hero/>
      <ProjectShowreel/>
      <About/>
      <Experience/>
      <section id="projects" aria-labelledby="projects-title" className="section shell work">
        <SectionHeading id="projects-title" label="Projects" title="Selected" accent="Work"/>
        <Projects/>
      </section>
      <section id="skills" aria-labelledby="skills-title" className="section shell">
        <SectionHeading id="skills-title" label="Technical skills" title="Technology" accent="Stack"/>
        <TechnologyStack/>
      </section>
      <section id="toolbox" aria-labelledby="toolbox-title" className="section shell">
        <SectionHeading id="toolbox-title" label="Development workflow" title="My Engineering" accent="Toolbox"/>
        <EngineeringToolbox/>
      </section>
      <Certifications/>
      <section id="achievements" aria-labelledby="achievements-title" className="section shell">
        <SectionHeading id="achievements-title" label="Recognition" title="Career" accent="Achievements"/>
        <div className="toolbox-grid">{achievements.map(([title,issuer,description]) => <article className="tool" key={title}><Award size={22}/><h3>{title}</h3><p className="mono">{issuer}</p><p>{description}</p></article>)}</div>
      </section>
      <AcademicBackground/>
      <section id="contact" aria-labelledby="contact-title" className="section shell">
        <SectionHeading id="contact-title" label="Contact" title="Let’s Build Something" accent="Meaningful"/>
        <Contact/>
      </section>
    </main>
    <SiteFooter/>
    <MotionSetup/>
  </>;
}
