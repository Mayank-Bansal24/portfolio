import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { stats } from '../data/portfolioData';

function StatCard({ value, unit, label, detail, decimals }) {
  const [displayed, setDisplayed] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  useEffect(() => {
    if (!inView) return;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    let step = 0;
    const iv = setInterval(() => {
      step++;
      current = Math.min(current + increment, value);
      setDisplayed(+current.toFixed(decimals));
      if (step >= steps) clearInterval(iv);
    }, 1800 / steps);
    return () => clearInterval(iv);
  }, [inView, value, decimals]);

  return (
    <div className="stat-card" ref={ref}>
      <div className="sc-num-row">
        <span className="sc-num">{displayed.toFixed(decimals)}</span>
        {unit && <span className="sc-unit">{unit}</span>}
      </div>
      <div className="sc-label">{label}</div>
      <div className="sc-detail">{detail}</div>
    </div>
  );
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const chips = [
    'Distributed Systems', 'AI / LLM Engineering', 'Streaming Data Pipelines',
    'Competitive Programming', 'Enterprise Architecture', 'IIT Mandi',
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-eyebrow">About</div>
        <div className="about-grid">
          <div className={`about-left reveal ${inView ? 'visible' : ''}`} ref={ref}>
            <h2 className="section-title">Background &amp; <span className="accent">Expertise</span></h2>
            <p className="section-sub">B.Tech CSE · IIT Mandi · Minor in Management · CGPA 8.17</p>
            <p className="about-lead">
              Senior Software Engineer at <strong>Nucleus Software</strong> with 2 years
              building production systems for financial services.
            </p>
            <ul className="about-highlights">
              <li>Shipped <strong>Production 7-Node LangGraph Multi-Agent AI Platform</strong> serving 1,500+ active users at 99% uptime</li>
              <li>Built a Low-Code Integration Platform that cut 60-day cycles to <strong>under 3 hours</strong></li>
              <li>Architected streaming data lakehouses with Kafka, Spark, and Apache Iceberg</li>
              <li><strong>Codeforces Specialist (1514)</strong> · <strong>CodeChef 4★ (1809)</strong> · ICPC Pre-Regionals 2022</li>
            </ul>
            <div className="chips">
              {chips.map(c => <span key={c} className="chip">{c}</span>)}
            </div>
          </div>
          <div className="about-right">
            <div className="stat-cards">
              {stats.map(s => <StatCard key={s.label} {...s} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
