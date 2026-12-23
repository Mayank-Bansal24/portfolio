import { useId, useRef, useState } from 'react';

/* An ordered pipeline. Choosing a stage explains what happens there. */
export default function Route({ stages, label }) {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const id = useId();

  const onKeyDown = (e) => {
    const last = stages.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowDown: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next].focus();
  };

  return (
    <div className="route">
      <p className="figure-label" id={`${id}-label`}>{label}. Select a stage to see what it does.</p>
      <div className="route-stages" role="tablist" aria-labelledby={`${id}-label`} onKeyDown={onKeyDown}>
        {stages.map((s, i) => (
          <button
            key={s.name}
            ref={el => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            style={{ order: i * 2 }}
            className={`stage ${s.wide ? 'stage-wide' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      {/* Every detail shares one grid cell, so the page never jumps between stages.
          On phones, `order` places the detail directly under the chosen stage. */}
      <div className="route-detail" style={{ order: active * 2 + 1 }} role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        {stages.map((s, i) => (
          <p key={s.name} className={i === active ? 'is-active' : ''}>{s.detail}</p>
        ))}
      </div>
    </div>
  );
}
