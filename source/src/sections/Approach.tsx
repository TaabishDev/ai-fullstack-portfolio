import { useRef } from 'react';
import { Check, Code2, Layers, MousePointerClick, Search, Workflow, type LucideIcon } from 'lucide-react';
import { gsap, reduced, Split, useGSAP } from '../lib/motion';

const steps: [string, string, string, LucideIcon, string][] = [
 ['01','Hackstronauts','Winner of the 24-hour hackathon at SRM University, Chennai.',Search,'#DDF1FA'],
 ['02','SRCAS Hackathon 2.0','Finalist in Coimbatore.',Workflow,'#EBD9FB'],
 ['03','XACTITUDE HackFest','Contestant at Kristu Jayanti College, Bangalore.',MousePointerClick,'#FCEFB4'],
 ['04','XILLENCE 2K26','Hosted the Soft & Tech Evaluation Event at Sri Krishna Arts and Science College, Coimbatore.',Layers,'#D5F5DC'],
 ['05','Pizza DAO','Hosted and spoke at Bitcoin Pizza Day in Coimbatore.',Code2,'#FBE3D6'],
 ['06','Team 1 Gaming Night','Co-hosted seasons 1 and 2 of the Avalanche Chain event in Coimbatore.',Layers,'#DDF1FA'],
];
/** Connected learning-plan style timeline; the line fills as you scroll. */
export default function Approach() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduced()) return;
    gsap.fromTo('.tl-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.tl', start: 'top 60%', end: 'bottom 60%', scrub: true } });
    gsap.utils.toArray<HTMLElement>('.tl-item').forEach((it, i) => {
      gsap.from(it.querySelector('.tl-card'), { x: i % 2 ? 80 : -80, rotate: i % 2 ? 4 : -4, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 80%' } });
      gsap.from(it.querySelector('.tl-node'), { scale: 0, duration: 0.6, ease: 'back.out(3)', scrollTrigger: { trigger: it, start: 'top 62%' } });
      gsap.from(it.querySelector('.tl-ic'), { rotate: -180, scale: 0, duration: 1, ease: 'back.out(1.6)', scrollTrigger: { trigger: it, start: 'top 75%' } });
    });
  }, { scope: root });

  return (
    <section className="approach" id="approach" ref={root}>
      <span className="eyebrow">02 / Beyond the classroom</span>
      <div className="sec-head">
        <Split as="h2" data-split text={'Awards and\n*leadership.*'} />
        <p data-reveal>I compete in hackathons and host events for students and local developer communities.</p>
      </div>
      <div className="tl">
        <span className="tl-line"><i className="tl-fill" /></span>
        {steps.map(([n, t, d, Icon, bg], i) => (
          <div className={`tl-item ${i % 2 ? 'right' : 'left'}`} key={n}>
            <span className="tl-node" />
            <article className="tl-card" style={{ background: bg }}>
              <i className="tl-ic"><Icon size={20} /></i>
              <span className="mono">Event {n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <div className="tl-actions"><span className="chip ok">{i < 3 ? 'Hackathon' : 'Community'}</span><span className="round">⋯</span><span className="round dark"><Check size={14} /></span></div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
