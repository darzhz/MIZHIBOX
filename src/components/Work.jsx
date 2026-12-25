import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/content';
import { CaseStudyDialog } from './CaseStudyDialog';
import { ProjectCard } from './ProjectCard';
import { RevealLines } from './RevealLines';

export function Work() {
  const dialogRef = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedIndex === null || !dialog || dialog.open) return;
    dialog.showModal();
    dialog.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedIndex]);

  const selected = selectedIndex === null ? null : projects[selectedIndex];
  const nextProject =
    selectedIndex === null ? null : projects[(selectedIndex + 1) % projects.length];

  return (
    <section id="work" className="work section--dark" aria-labelledby="work-title">
      <div className="container">
        <div className="section-intro work__intro">
          <p className="section-label mono" data-reveal>
            <span className="mark" aria-hidden="true" />
            02 — Selected work
          </p>

          <div className="section-intro__main">
            <RevealLines
              id="work-title"
              className="section-intro__heading work__heading"
              lines={[
                'Selected',
                <>
                  work<span className="accent">.</span>
                </>,
              ]}
            />
            <p className="section-intro__copy" data-reveal style={{ '--reveal-delay': '120ms' }}>
              Six studies in product cinematography — each built from scratch, frame by frame,
              beyond the reach of a traditional set.
            </p>
          </div>
        </div>

        <div className="work__grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              onOpen={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      </div>

      <CaseStudyDialog
        dialogRef={dialogRef}
        project={selected}
        nextProject={nextProject}
        total={projects.length}
        onNext={() => setSelectedIndex((index) => (index + 1) % projects.length)}
        onClosed={() => setSelectedIndex(null)}
      />
    </section>
  );
}
