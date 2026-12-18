export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-sheen" aria-hidden="true" />
      <div className="site-width hero-shell">
        <div className="hero-copy">
          <p className="eyebrow light">STRATEGY · DIGITAL PRODUCTS · AI · GROWTH</p>
          <h1 id="hero-title">Find the friction.<br />Build the fix.<br />Grow what works.</h1>
          <p className="hero-sub">AI consulting and workflow automation for businesses in India, alongside custom software and SaaS development. Start with the problem that matters.</p>
          <div className="hero-actions">
            <a className="button lime" href="#approach">Explore our approach</a>
            <a className="text-link on-dark" href="#contact">Talk to us</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Friction, audience and goal become a path through Shape, Build and Grow">
          <div className="input-group">
            <span className="input-pill input-one">friction</span>
            <span className="input-pill input-two">audience</span>
            <span className="input-pill input-three">goal</span>
            <svg className="converge" viewBox="0 0 200 210" preserveAspectRatio="none" aria-hidden="true">
              <path className="draw-line" d="M4 27 C100 27 70 105 195 105" />
              <path className="draw-line accent-line" d="M4 105 C90 105 105 105 195 105" />
              <path className="draw-line" d="M4 185 C100 185 70 105 195 105" />
              <circle cx="194" cy="105" r="5" fill="#f6f3e9" />
            </svg>
          </div>
          <div className="stage-grid">
            <article className="stage shape-stage"><div className="stage-head"><b>SHAPE</b><span>01</span></div><div className="stage-rule" /><ul><li>Clarify the problem</li><li>Align on the opportunity</li><li>Define success</li></ul><div className="mini-document"><span /><span /><span /></div></article>
            <article className="stage build-stage"><div className="stage-head"><b>BUILD</b><span>02</span></div><div className="stage-rule" /><div className="build-progress"><span>Design</span><i style={{ "--bar": "70%" } as React.CSSProperties} /><span>Develop</span><i style={{ "--bar": "52%" } as React.CSSProperties} /><span>Integrate</span><i style={{ "--bar": "80%" } as React.CSSProperties} /></div></article>
            <article className="stage grow-stage"><div className="stage-head"><b>GROW</b><span>03</span></div><div className="stage-rule" /><div className="grow-cycle"><span>Learn</span><span>Iterate</span><span>Scale</span></div><p>Refine based on real use.<br />Keep what works moving.</p></article>
          </div>
          <p className="hero-cycle">A CONTINUOUS CYCLE FOR WHAT WORKS</p>
        </div>
      </div>
      <span className="hero-index" aria-hidden="true">01 / 06</span>
    </section>
  );
}
