'use client';

import {useId, useState, useSyncExternalStore, type PointerEvent} from 'react';
import {Braces, Cloud, Database, FlaskConical, Layers3, PanelsTopLeft, Server} from 'lucide-react';
import {LayoutGroup, motion} from 'motion/react';
import {skills} from '@/data/portfolio';
import {TechIcon} from './tech-icon';

const coreStack = [
  ['MongoDB', 'Document database'],
  ['Express', 'API framework'],
  ['React', 'User interfaces'],
  ['Node.js', 'Server runtime'],
  ['Docker', 'Containers'],
  ['PostgreSQL', 'Relational database'],
  ['Redis', 'Caching'],
] as const;

const categories = {
  Languages: Braces,
  Backend: Server,
  Databases: Database,
  Frontend: PanelsTopLeft,
  DevOps: Cloud,
  Testing: FlaskConical,
  Fundamentals: Layers3,
};

const categoryKeys = Object.keys(categories) as (keyof typeof skills)[];
const largestCategory = Math.max(...categoryKeys.map(category => skills[category].length));
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(notify: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener('change', notify);
  return () => preference.removeEventListener('change', notify);
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function moveSpotlight(event: PointerEvent<HTMLLIElement>) {
  if (event.pointerType === 'touch') return;
  const {currentTarget, clientX, clientY} = event;
  const bounds = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--spotlight-x', `${((clientX - bounds.left) / bounds.width) * 100}%`);
  currentTarget.style.setProperty('--spotlight-y', `${((clientY - bounds.top) / bounds.height) * 100}%`);
}

export function TechnologyStack() {
  const [selected, setSelected] = useState<keyof typeof skills>('Backend');
  const [hasSwitched, setHasSwitched] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false);
  const groupId = useId();
  const CategoryIcon = categories[selected];

  function selectCategory(category: keyof typeof skills) {
    if (category === selected) return;
    setHasSwitched(true);
    setSelected(category);
  }

  return (
    <div className="technology-stack">
      <div className="technology-core">
        <h3>Core stack</h3>
        <ul className="technology-core-grid" aria-label="Core technologies">
          {coreStack.map(([name, role]) => (
            <li key={name} className="technology-card" data-technology={name} onPointerMove={reducedMotion ? undefined : moveSpotlight}>
              <span className="technology-icon"><TechIcon name={name} size={34}/></span>
              <strong>{name}</strong>
              <span className="technology-role">{role}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="technology-catalog">
        <LayoutGroup id={groupId}>
          <div className="technology-filters" role="group" aria-label="Technology categories">
            {categoryKeys.map(category => {
              const Icon = categories[category];
              return (
                <button key={category} type="button" aria-pressed={selected === category} aria-controls="technology-category" onClick={() => selectCategory(category)}>
                  {selected === category && <motion.span className="technology-active-tab" aria-hidden="true" layoutId={reducedMotion ? undefined : 'active-category'} transition={{duration:.28,ease:'easeOut'}}/>}
                  <Icon size={16} aria-hidden="true"/>{category}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
        <div className="technology-category" id="technology-category" aria-live="polite">
          <h3>{selected}</h3>
          <div className="technology-category-grids">
            <ul className="technology-skill-grid technology-grid-space" aria-hidden="true">
              {Array.from({length:largestCategory}, (_, index) => <li key={index}/>)}
            </ul>
            <ul className="technology-skill-grid" key={selected}>
              {skills[selected].map((skill, index) => (
                <motion.li
                  key={skill}
                  className="technology-card"
                  data-technology={skill}
                  onPointerMove={reducedMotion ? undefined : moveSpotlight}
                  initial={hasSwitched && !reducedMotion ? {opacity:0, y:8} : false}
                  animate={{opacity:1, y:0}}
                  transition={{duration:.24,delay:Math.min(index,7) * .055,ease:'easeOut'}}
                >
                  <span className="technology-icon"><TechIcon name={skill} fallback={CategoryIcon}/></span>
                  <span>{skill}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
