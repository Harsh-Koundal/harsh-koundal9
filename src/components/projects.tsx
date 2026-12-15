'use client';

import {useEffect, useRef, useState, type CSSProperties, type PointerEvent} from 'react';
import {ArrowUpRight, ChevronDown, Github, Maximize, Monitor, X} from 'lucide-react';
import {projects, type Project} from '@/data/portfolio';
import {ProjectArt} from './project-art';

type Selection = {project: Project; mode: 'case' | 'preview'};
const projectCards = projects.filter(project => project.id !== 'zenx');
const projectBatchSize = 4;
function CaseDetails({project}: {project: Project}) {
  return <>
    <h4>Engineering challenge</h4><p>{project.challenge}</p>
    <h4>My contributions</h4><p>{project.contributions}</p>
    <h4>Implementation</h4>
    <ul className="details-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    <ul className="tags" aria-label="Technologies">{project.stack.map(tech => <li key={tech}>{tech}</li>)}</ul>
  </>;
}

function trackSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse') return;
  const {currentTarget, clientX, clientY} = event;
  const bounds = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--project-spotlight-x', `${clientX - bounds.left}px`);
  currentTarget.style.setProperty('--project-spotlight-y', `${clientY - bounds.top}px`);
  currentTarget.dataset.spotlight = '';
}

function clearSpotlight(event: PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.spotlight;
}

export function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const frameHost = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<Selection|null>(null);
  const [frame, setFrame] = useState(false);
  const [full, setFull] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    if (selection && !dialog.current?.open) dialog.current?.showModal();
  }, [selection]);

  function show(project: Project, mode: Selection['mode'], button: HTMLElement) {
    trigger.current = button;
    setFrame(mode === 'preview' && Boolean(project.embed));
    setFull(false);
    setSelection({project, mode});
  }

  const project = selection?.project;
  const visibleProjects = showAllProjects ? projectCards : projectCards.slice(0, projectBatchSize);

  return (
    <>
      <div className="project-grid">
        {visibleProjects.map((project, index) => (
          <article
            className="project-card"
            id={`project-${project.id}`}
            key={project.id}
            onPointerMove={trackSpotlight}
            onPointerLeave={clearSpotlight}
            style={{'--project-reveal-delay':`${(index % projectBatchSize) * 65}ms`} as CSSProperties}
          >
            <ProjectArt project={project} sizes="(max-width: 670px) calc(100vw - 34px), (max-width: 1050px) calc(50vw - 41px), (max-width: 1436px) calc(50vw - 61px), 656px"/>
            <div className="project-copy">
              <p className="eyebrow">{project.category}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="tags" aria-label="Technologies">{project.stack.slice(0,5).map(tech => <li key={tech}>{tech}</li>)}</ul>
              <div className="project-actions">
                <details className="case-study">
                  <summary className="text-link" aria-label={`Case study: ${project.name}`} onClick={event => {
                    event.preventDefault();
                    show(project,'case',event.currentTarget);
                  }}><span>Case study</span> <ArrowUpRight size={15} aria-hidden="true"/></summary>
                  {!(selection?.project === project && selection.mode === 'case') && <CaseDetails project={project}/>}
                </details>
                {project.live && <a className="text-link" aria-label={`Live preview: ${project.name}`} href={project.live} onClick={event => {
                  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  show(project,'preview',event.currentTarget);
                }}><Monitor size={15} aria-hidden="true"/> <span>Live preview</span></a>}
                {project.repo && <a className="text-link" aria-label={`Repository: ${project.name}`} href={project.repo} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true"/> <span>Repository</span></a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      {!showAllProjects && projectCards.length > projectBatchSize && (
        <div className="project-pagination">
          <button className="button secondary" type="button" onClick={() => setShowAllProjects(true)}>
            Show more projects <ChevronDown size={16} aria-hidden="true"/>
          </button>
        </div>
      )}
      <dialog className={`project-dialog ${full ? 'expanded' : ''}`} ref={dialog} aria-labelledby={project ? 'project-dialog-title' : undefined} onClick={event => {if (event.target === event.currentTarget) event.currentTarget.close();}} onClose={() => {setSelection(null); setFrame(false); trigger.current?.focus();}}>
        {project && <div className="dialog-inner">
          <div className="dialog-header">
            <div><p className="eyebrow">{selection.mode === 'case' ? 'Case study' : 'Live preview'}</p><h3 id="project-dialog-title">{project.name}</h3></div>
            <button className="icon-button" aria-label="Close project" onClick={() => dialog.current?.close()}><X size={22}/></button>
          </div>
          <p>{project.description}</p>
          {selection.mode === 'case' ? <>
            <CaseDetails project={project}/>
            <div className="actions">{project.live && <button className="button secondary" onClick={() => {setSelection({project,mode:'preview'}); setFrame(Boolean(project.embed));}}>Live preview <Monitor size={16}/></button>}{project.repo && <a className="button secondary" href={project.repo} target="_blank" rel="noreferrer">Repository <Github size={16}/></a>}</div>
          </> : <>
            <div className="actions preview-actions">
              <a className="button primary" href={project.live} target="_blank" rel="noreferrer">Open Live Application <ArrowUpRight size={16}/></a>
              {frame && <button className="button secondary" onClick={async () => {if (document.fullscreenElement) {await document.exitFullscreen(); return;} try {await frameHost.current?.requestFullscreen();} catch {setFull(value => !value);}}}><Maximize size={16}/> Fullscreen</button>}
            </div>
            {project.login && <p className="small">Some features may require signing in on the live application.</p>}
            {frame ? <>
              <div className="frame-host" ref={frameHost}>
                <iframe src={project.live} loading="lazy" title={`${project.name} live application`} sandbox="allow-scripts allow-same-origin allow-forms allow-downloads" referrerPolicy="no-referrer" onError={() => setFrame(false)}/>
              </div>
              <p className="small">If the app stays blank, open it in a new tab or <button className="text-link" onClick={() => setFrame(false)}>{project.screenshots?.length ? 'view the screenshot' : 'view the illustration'}</button>.</p>
            </> : <ProjectArt project={project}/>}
          </>}
        </div>}
      </dialog>
    </>
  );
}
