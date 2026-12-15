'use client';

import {useEffect, useRef, useState} from 'react';
import {Download, Menu, Moon, Sun, X} from 'lucide-react';
import {navigation, personal, quotes} from '@/data/portfolio';

const headerNavigation = navigation.filter(([id]) => id !== 'skills' && id !== 'toolbox');

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#090a10' : '#ffffff');
  try {localStorage.setItem('portfolio-theme', theme);}
  catch {
    // The current page can still switch themes when storage is unavailable.
  }
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [overHero, setOverHero] = useState(true);
  const header = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const hero = document.getElementById('home');
    const sections = navigation.flatMap(([id]) => {
      const element = document.getElementById(id);
      return element ? [element] : [];
    });
    sections.reverse();
    let frame = 0;
    function sync() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (hero && header.current) {
          setOverHero(hero.getBoundingClientRect().bottom >= header.current.getBoundingClientRect().bottom);
        }
        const last = sections.find(section => section.getBoundingClientRect().top <= 145);
        setActive(last?.id ?? 'home');
      });
    }
    sync();
    window.addEventListener('scroll',sync,{passive:true});
    window.addEventListener('resize',sync);
    return () => {cancelAnimationFrame(frame); window.removeEventListener('scroll',sync); window.removeEventListener('resize',sync);};
  }, []);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia('(min-width: 941px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change',close);
    return () => desktop.removeEventListener('change',close);
  }, [open]);

  function dismiss() {
    setOpen(false);
    menuButton.current?.focus({preventScroll:true});
  }

  // On mobile the disclosed links follow their trigger in the tab sequence.
  const links = <nav id="portfolio-navigation" aria-label="Main navigation" className={open ? 'nav open' : 'nav'}>
    {headerNavigation.map(([id,label]) => <a href={`#${id}`} key={id} aria-current={active === id ? 'location' : undefined} onClick={open ? dismiss : undefined}>{label}</a>)}
  </nav>;
  return <header ref={header} className="site-header shell" data-over-hero={overHero} onBlur={event => {
    if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }} onKeyDown={event => {
    if (open && event.key === 'Escape') dismiss();
  }}>
    <div className="header-inner">
      <a href="#home" className="logo" aria-label="HK — Harsh Koundal home"><span aria-hidden="true">HK<span className="period">.</span></span></a>
      {!open && links}
      <div className="header-actions">
        <button className="icon-button theme-toggle" type="button" onClick={toggleTheme}>
          <span className="theme-action-light"><Sun size={18} aria-hidden="true"/><span className="sr-only">Switch to light mode</span></span>
          <span className="theme-action-dark"><Moon size={18} aria-hidden="true"/><span className="sr-only">Switch to dark mode</span></span>
        </button>
        <a className="button secondary header-resume" href={personal.resume} download="Harsh-Koundal.pdf" onFocus={() => setOpen(false)}><Download size={15}/> Resume</a>
        <button ref={menuButton} className="icon-button menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="portfolio-navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
      {open && links}
    </div>
  </header>;
}

export function MotionSetup() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) {
        if (target.id === 'showreel') {
          target.toggleAttribute('data-visible',isIntersecting);
        } else if (isIntersecting) {
          target.setAttribute('data-entered','');
          observer.unobserve(target);
        }
      }
    });
    document.querySelectorAll('.section-heading, .project-card, #showreel').forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}

export function QuoteCarousel() {
  const [index,setIndex] = useState(0);
  return <div className="quote-panel"><span aria-hidden="true" className="quote-mark">“</span><blockquote aria-live="polite">{quotes[index]}</blockquote><div className="quote-controls">{quotes.map((_,i) => <button key={i} aria-label={`Quote ${i+1}`} aria-pressed={i === index} onClick={() => setIndex(i)}/>)}</div></div>;
}
