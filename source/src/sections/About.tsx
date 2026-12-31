import { useRef } from 'react';
import { Accessibility, Briefcase, Code2, GraduationCap, Layers, Lightbulb, PenTool, Play, Search, Smartphone, Sparkles, Workflow } from 'lucide-react';
import { gsap, reduced, Split, useGSAP } from '../lib/motion';

const skills = [[Search,'Python · OpenCV'],[Workflow,'TensorFlow · TensorFlow.js'],[Layers,'scikit-learn · Keras · PyTorch'],[PenTool,'JavaScript · HTML · CSS'],[Play,'React · Node.js · Express.js'],[Smartphone,'React Native'],[Accessibility,'MongoDB · MySQL'],[Code2,'Solidity · Ethereum · Remix IDE · MetaMask'],[Code2,'Git · GitHub · VS Code']] as const;
const events = [
 {kind:'Internship',icon:Briefcase,when:'Apr to May 2026',text:'Blockchain Developer Intern at Marma Fintech Private Limited. I connected a React Native client to an Express API and deployed Solidity contracts.',bg:'#DDF1FA',pill:'Coimbatore'},
 {kind:'Certifications',icon:Sparkles,when:'',text:'Gen AI Basics: How LLMs Work (Duke University, Coursera) and Oracle Certified Foundation Associate.',bg:'#EBD9FB'},
 {kind:'Publication',icon:Lightbulb,when:'Apr 2025',text:'AR/VR Embedded Website Application for Steel-Based Products, Nilgiri College Summit.',bg:'#FCEFB4'},
];
export default function About() {
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduced()) return;
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const o = { v: 0 }, end = Number(el.dataset.count);
      gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 92%' }, onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
    });
    gsap.from('.event', { y: 90, rotate: (i) => [-4, 3, -2][i], opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.events', start: 'top 80%' } });
    gsap.fromTo('.edu', { rotate: 0, y: 60 }, { rotate: -6, y: 0, ease: 'none', scrollTrigger: { trigger: '.events', start: 'top 80%', end: 'bottom 40%', scrub: true } });
    gsap.from('.stat', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } });
    gsap.from('.skills span', { scale: 0, opacity: 0, stagger: 0.05, duration: 0.6, ease: 'back.out(2)', scrollTrigger: { trigger: '.skills', start: 'top 88%' } });
  }, { scope: root });

  return (
    <section className="about" id="about" ref={root}>
      <div className="about-grid">
        <div className="about-copy">
          <span className="eyebrow">03 / A little about me</span>
          <Split as="h2" data-split text={'A little about\n*Taabish.*'} />
          <p data-reveal>I’m Mohammed Taabish A, an AI and full stack developer in Coimbatore. I work with Python for machine learning and JavaScript for web and mobile apps.</p>
          <p data-reveal>During my internship at Marma Fintech, I built BlockchainBank. It connects a mobile interface to an Ethereum wallet and smart contracts.</p>
          <div className="stats">
            <div className="stat"><b><span data-count="5">5</span></b><small>Projects</small></div>
            <div className="stat green"><b><span data-count="3">3</span></b><small>Hackathons</small><em className="party">🎉</em></div>
            <div className="stat dashed"><b><span data-count="2">2</span></b><small>Certifications</small></div>
          </div>
          <div className="toolkit" data-reveal>
            <small className="mono">Toolkit</small>
            <div className="skills">{skills.map(([Icon, s]) => <span key={s}><Icon size={14} />{s}</span>)}</div>
          </div>
        </div>
        <div className="events">
          <h3 className="events-title">My journey <span>🧭</span></h3>
          {events.map((e) => (
            <article className="event" key={e.kind} style={{ background: e.bg }}>
              <header><span><e.icon size={15} /> {e.kind}</span><small>{e.when}</small></header>
              <p>{e.text}</p>
              {e.pill && <span className="event-pill">{e.pill}</span>}
            </article>
          ))}
          <article className="event edu"><header><span><GraduationCap size={15} /> Education</span><small>Degrees</small></header><p>M.Sc. Information Technology, Sri Krishna Arts and Science College (in progress, CGPA 7.5).</p><p>B.Sc. Computer Technology with Blockchain &amp; Distributed Computing, Rathinam College of Arts &amp; Science (CGPA 6.9).</p></article>
        </div>
      </div>
    </section>
  );
}
