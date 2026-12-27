import { useState } from 'react';
import { base } from '../data/site';

const shots = [
  { file: '01-module-panel.png', title: 'Module panel', body: '89 registry modules with two-tier on/off ticks — daslang default on, GDScript and Jolt built in.' },
  { file: '02-pcg-graph.png', title: 'PCG graph', body: 'Procedural content graph dock with typed ports and a deterministic run preview.' },
  { file: '03-sequencer.png', title: 'Sequencer', body: 'Cinematic timeline with tracks, keyframes, cues and a scrubbable playhead.' },
  { file: '04-ecs-inspector.png', title: 'ECS inspector', body: 'Live component and archetype snapshot of the Rust ECS world.' },
];

export default function Gallery() {
  const [active, setActive] = useState(0);
  const shot = shots[active];
  return (
    <div className="gallery">
      <figure>
        <img src={`${base}/images/${shot.file}`} alt={`TorkEngine editor — ${shot.title}`} loading="lazy" />
        <figcaption>
          <strong>{shot.title}.</strong> {shot.body}
        </figcaption>
      </figure>
      <div className="gallery-tabs" role="tablist" aria-label="Editor screenshots">
        {shots.map((s, i) => (
          <button key={s.file} role="tab" aria-selected={i === active} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}
