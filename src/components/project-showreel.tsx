import type {CSSProperties} from 'react';
import Image from 'next/image';
import {projects} from '@/data/portfolio';
import {ProjectArt} from './project-art';

// Stagger the frames around a single loop so each row needs only one copy.
export function ProjectShowreel() {
  return (
    <div id="showreel" className="project-showreel" aria-hidden="true">
      <div className="showreel-stage">
        <div className="showreel-wall" style={{'--frames':projects.length} as CSSProperties}>
          {[0,1,2].map(row => (
            <div className="showreel-row" key={row}>
              {projects.map((project,index) => (
                <div className="showreel-frame" key={project.id} style={{'--slot':(index + row) % projects.length} as CSSProperties}>
                  <div className="showreel-frame-bar">{project.name}</div>
                  <div className="showreel-frame-image">
                    {project.screenshots?.[0]
                      ? <Image src={project.screenshots[0]} alt="" fill sizes="(max-width: 760px) 176px, (max-width: 1652px) 23vw, 380px"/>
                      : <ProjectArt project={project}/>}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
