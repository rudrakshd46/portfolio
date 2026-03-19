import { useEffect } from "react";

const timeline = [
  {
    date: "Apr 2026 - Present",
    role: "Senior Corporate Actuarial Analyst",
    place: "Swiss Re • Bangalore, Karnataka",
    points: [
      "Led assumption design for migration from RAFM, AXIS, and Prophet to PathWise.",
      "Defined target architecture for decrements, premium calculations, and overall model structure.",
      "Worked on IFRS 17 modelling design across Prophet, DCS, and Python frameworks.",
      "Established validation and benchmarking standards for migration success.",
      "Evaluated alternative modelling solutions including GPU-based RAFM and Helix.",
    ],
  },
  {
    date: "Jul 2024 - Mar 2026",
    role: "Corporate Actuarial Analyst",
    place: "Swiss Re • Bangalore, Karnataka",
    points: [
      "Supported global modelling outside the US and Canada across Asia, ANZ, and EMEA.",
      "Supported RAFM to AXIS migration for Asia, ANZ, and EMEA business.",
      "Built automation tools for result comparison, assumptions, and recurring workflows.",
      "Performed inbound data testing and supported valuation team BAU analysis.",
      "Explored alternative AXIS setups to improve flexibility, efficiency, and standardization.",
    ],
  },
  {
    date: "Sep 2023 - Mar 2024",
    role: "Actuarial Intern",
    place: "Aegon Life Insurance • Mumbai, Maharashtra",
    points: [
      "Supported business projections, planning, and model development with senior actuaries.",
      "Worked on new business and in-force projection models.",
      "Prepared reports and management summaries using Excel and Prophet outputs.",
    ],
  },
  {
    date: "Aug 2022 - Sep 2022",
    role: "Actuarial Summer Intern",
    place: "PNB MetLife • Mumbai, Maharashtra",
    points: [
      "Supported mortality and persistency experience analysis processes.",
      "Built Python and VBA automations for DCS and Prophet run comparisons.",
      "Compressed multi-step internal workflows into faster single-click processes.",
    ],
  },
];

const examItems = [
  ["CS1 / CT3", "Passed"],
  ["CM1 / CT1 + CT5", "Passed"],
  ["CM2 / CT8", "Passed"],
  ["CB1 / CT2", "Passed"],
  ["CB2 / CT7", "Passed"],
  ["CB3 / CT9", "Passed"],
  ["CP1 / CA1", "Passed"],
  ["CP2 / CA2", "Passed"],
  ["SP9 / ST9", "Passed"],
  ["SP2 / ST2", "Appearing"],
  ["CP3 / CA3", "Appearing"],
];

const skillTags = [
  "Actuarial Modelling",
  "Cashflow Testing",
  "IFRS 17",
  "Statistics",
  "Mathematics",
  "Data Analysis",
  "Visualization",
  "Python",
  "R",
  "SQL",
  "VBA",
  "DCS",
  "Prophet",
  "GGY AXIS",
  "RAFM",
  "PathWise",
];

function App() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealElements = document.querySelectorAll(".reveal");
    const tiltPanels = document.querySelectorAll(".tilt-panel");
    const heroVisual = document.querySelector(".hero-visual");
    const sceneLayers = document.querySelectorAll(".scene-layer");

    if (reducedMotion) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.16 }
    );

    revealElements.forEach((element) => observer.observe(element));

    const cleanup = [];

    tiltPanels.forEach((panel) => {
      const onMove = (event) => {
        const rect = panel.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        panel.style.transform = `perspective(1400px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-4px)`;
        panel.style.boxShadow = "0 36px 100px rgba(31, 46, 79, 0.18)";
      };

      const onLeave = () => {
        panel.style.transform = "";
        panel.style.boxShadow = "";
      };

      panel.addEventListener("mousemove", onMove);
      panel.addEventListener("mouseleave", onLeave);
      cleanup.push(() => {
        panel.removeEventListener("mousemove", onMove);
        panel.removeEventListener("mouseleave", onLeave);
      });
    });

    if (heroVisual) {
      const onHeroMove = (event) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

        sceneLayers.forEach((layer) => {
          const depth = Number(layer.dataset.depth || 0);
          layer.style.transform = `translate3d(${x * depth}px, ${y * depth * -0.45}px, 0)`;
        });
      };

      const onHeroLeave = () => {
        sceneLayers.forEach((layer) => {
          layer.style.transform = "";
        });
      };

      heroVisual.addEventListener("mousemove", onHeroMove);
      heroVisual.addEventListener("mouseleave", onHeroLeave);
      cleanup.push(() => {
        heroVisual.removeEventListener("mousemove", onHeroMove);
        heroVisual.removeEventListener("mouseleave", onHeroLeave);
      });
    }

    return () => {
      observer.disconnect();
      cleanup.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div className="bg-orb orb-a" />
      <div className="bg-orb orb-b" />
      <div className="bg-grid" aria-hidden="true" />

      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="#hero">RD</a>
          <nav className="topnav">
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#exams">Exams</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="topbar-link" href="./assets/RoudrakshDarbari_CV_Actuarial.pdf">Resume</a>
        </header>

        <main>
          <section className="hero" id="hero">
            <div className="hero-copy">
              <p className="eyebrow">Actuarial Modelling • Strategy • Systems</p>
              <h1>
                Building actuarial
                <span>systems that feel engineered.</span>
              </h1>
              <p className="hero-summary">
                I’m Roudraksh Darbari, a Senior Corporate Actuarial Analyst at Swiss Re working
                across PathWise migration design, IFRS 17 modelling, validation frameworks, and
                automation across Asia, EMEA, and ANZ.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">Explore Experience</a>
                <a className="button button-secondary" href="./assets/RoudrakshDarbari_CV_Actuarial.pdf">Open CV</a>
              </div>
              <div className="hero-badges">
                <span>Promotion in 2026</span>
                <span>Outstanding Contributor</span>
                <span>PathWise + IFRS 17</span>
              </div>
              <div className="hero-meta">
                <a href="mailto:rudrakshd46@gmail.com">rudrakshd46@gmail.com</a>
                <a href="tel:+919711816824">+91 9711816824</a>
                <a href="https://linkedin.com/in/roudraksh-darbari" target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>

            <div className="hero-visual tilt-panel">
              <div className="hero-scene">
                <div className="scene-sun scene-layer" data-depth="10" />
                <div className="scene-planet scene-layer" data-depth="22" />
                <div className="scene-card scene-layer" data-depth="18">
                  <div className="scene-card-header">
                    <span /><span /><span />
                  </div>
                  <div className="scene-card-line w-88" />
                  <div className="scene-card-line w-62" />
                  <div className="scene-card-line w-76" />
                  <div className="scene-card-line w-58" />
                  <div className="scene-card-line w-70" />
                </div>
                <div className="scene-prism scene-layer" data-depth="30" />
                <div className="scene-rings scene-layer" data-depth="12">
                  <span /><span /><span />
                </div>
                <div className="scene-machine scene-layer" data-depth="28">
                  <div className="machine-body" />
                  <div className="machine-screen" />
                  <div className="machine-arm arm-left" />
                  <div className="machine-arm arm-right" />
                  <div className="machine-base" />
                </div>
                <div className="scene-chart scene-layer" data-depth="24">
                  <span className="bar bar-a" />
                  <span className="bar bar-b" />
                  <span className="bar bar-c" />
                  <span className="bar bar-d" />
                </div>
                <div className="scene-ground scene-layer" data-depth="6" />
                <article className="floating-note note-a scene-layer" data-depth="32">
                  <span className="card-label">Current Role</span>
                  <strong>Senior Corporate Actuarial Analyst</strong>
                  <p>Swiss Re • April 2026 - Present</p>
                </article>
                <article className="floating-note note-b scene-layer" data-depth="26">
                  <span className="card-label">Current Focus</span>
                  <p>PathWise migration, IFRS 17 design, validation and modelling strategy.</p>
                </article>
                <div className="scene-pill scene-layer" data-depth="16">Asia • EMEA • ANZ</div>
              </div>
            </div>
          </section>

          <section className="signal-strip reveal">
            <div className="signal-track">
              {["PATHWISE", "IFRS 17", "AXIS", "RAFM", "PROPHET", "PYTHON", "VALIDATION", "ANZ", "ASIA", "EMEA",
                "PATHWISE", "IFRS 17", "AXIS", "RAFM", "PROPHET", "PYTHON"].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </section>

          <section className="section grid-two" id="about">
            <article className="panel reveal tilt-panel">
              <p className="section-tag">About</p>
              <h2>Actuarial work with engineering instinct.</h2>
              <p>
                My work sits where actuarial judgement meets systems execution. I enjoy building
                cleaner model logic, stronger validation approaches, scalable automation, and
                implementation structures that make complex modelling ecosystems more dependable.
              </p>
              <div className="about-accent">
                <div className="accent-line" />
                <div className="accent-note">
                  <strong>What I enjoy most</strong>
                  <span>Making actuarial systems clearer, faster, and more reliable.</span>
                </div>
              </div>
            </article>

            <article className="panel reveal tilt-panel">
              <p className="section-tag">Snapshot</p>
              <div className="snapshot-grid">
                <div><strong>2+ Years</strong><span>Actuarial modelling and planning</span></div>
                <div><strong>9 / 13</strong><span>IFoA / IAI exams cleared</span></div>
                <div><strong>Swiss Re</strong><span>Senior Corporate Actuarial Analyst</span></div>
                <div><strong>9.315</strong><span>B.Tech CGPA in Information Technology</span></div>
              </div>
              <div className="mini-dashboard">
                <div className="dashboard-card">
                  <p className="dashboard-label">Impact Mix</p>
                  <div className="dashboard-bars">
                    <span style={{ height: "68%" }} />
                    <span style={{ height: "84%" }} />
                    <span style={{ height: "56%" }} />
                    <span style={{ height: "92%" }} />
                  </div>
                  <div className="dashboard-legend">
                    <span>Model</span>
                    <span>Automation</span>
                    <span>Testing</span>
                    <span>Design</span>
                  </div>
                </div>
                <div className="dashboard-card stat">
                  <p className="dashboard-label">Current Orbit</p>
                  <strong>Swiss Re</strong>
                  <span>Senior Corporate Actuarial Analyst</span>
                </div>
              </div>
            </article>
          </section>

          <section className="section panel reveal tilt-panel metrics-panel">
            <div className="panel-topline" />
            <div className="section-head">
              <p className="section-tag">Highlights</p>
              <h2>Work that combines actuarial depth with execution speed.</h2>
            </div>
            <div className="metrics-grid">
              <article><strong>Promotion</strong><span>Moved from Corporate Actuarial Analyst to Senior Corporate Actuarial Analyst in April 2026.</span></article>
              <article><strong>Recognition</strong><span>Awarded Outstanding Contributor of the Quarter in L&amp;H Valuations.</span></article>
              <article><strong>Migration Design</strong><span>Worked across RAFM, AXIS, Prophet, and PathWise migration thinking.</span></article>
              <article><strong>Automation</strong><span>Built tools for comparisons, assumptions, testing, and recurring BAU tasks.</span></article>
            </div>
            <div className="section-decoration"><span /><span /><span /></div>
          </section>

          <section className="section panel reveal tilt-panel" id="experience">
            <div className="panel-topline" />
            <div className="section-head">
              <p className="section-tag">Experience</p>
              <h2>Progression through modelling, migration, and valuation-aligned systems work.</h2>
            </div>
            <div className="experience-band">
              {["PathWise", "IFRS 17", "Benchmarking", "Validation", "Automation"].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="timeline">
              {timeline.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.date}`}>
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-body">
                    <h3>{item.role}</h3>
                    <p className="timeline-place">{item.place}</p>
                    <ul>
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="section grid-two" id="exams">
            <article className="panel reveal tilt-panel">
              <div className="panel-topline" />
              <p className="section-tag">Actuarial Exams</p>
              <h2>IFoA / IAI progress</h2>
              <div className="exam-progress">
                <div className="exam-progress-bar"><span /></div>
                <p>9 examinations cleared. SP2 and CP3 currently appearing.</p>
              </div>
              <ul className="exam-list">
                {examItems.map(([name, status]) => (
                  <li key={name}><span>{name}</span><strong>{status}</strong></li>
                ))}
              </ul>
              <div className="exam-footnote">
                <span>Structured progress across statistics, mathematics, business, modelling, and risk.</span>
              </div>
            </article>

            <article className="panel reveal tilt-panel" id="skills">
              <div className="panel-topline" />
              <p className="section-tag">Toolkit</p>
              <h2>Technical and actuarial stack</h2>
              <div className="tag-group">
                {skillTags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="skills-callout">
                <strong>Built for both analysis and implementation.</strong>
                <span>Comfortable moving between actuarial reasoning, tooling, and execution detail.</span>
              </div>
              <div className="tool-grid">
                <div>
                  <span className="tool-label">Modelling</span>
                  <strong>AXIS • RAFM • Prophet • PathWise</strong>
                </div>
                <div>
                  <span className="tool-label">Programming</span>
                  <strong>Python • SQL • VBA • R</strong>
                </div>
              </div>
            </article>
          </section>

          <section className="section grid-two">
            <article className="panel reveal tilt-panel">
              <div className="panel-topline" />
              <p className="section-tag">Education</p>
              <h2>Technical academic base</h2>
              <div className="stack-list">
                <div>
                  <h3>Maharaja Surajmal Institute of Technology</h3>
                  <p>Bachelor of Technology in Information Technology</p>
                  <span>Guru Gobind Singh Indraprastha University • July 2024 • CGPA 9.315 / 10.0</span>
                </div>
                <div>
                  <h3>Bal Bharati Public School</h3>
                  <p>Class XII</p>
                  <span>92.75% • Jul 2018 - Jul 2020 • New Delhi</span>
                </div>
              </div>
            </article>

            <article className="panel reveal tilt-panel">
              <div className="panel-topline" />
              <p className="section-tag">Activities</p>
              <h2>Leadership and communication</h2>
              <div className="stack-list compact">
                <div><p>Prakriti MSIT - Content Writer</p></div>
                <div><p>Placement Coordinator - Class of 2024</p></div>
                <div><p>House Captain (2018 - 2020), Best House Award (2019 &amp; 2020)</p></div>
                <div><p>Active member of literary, dramatics, debating, and heritage clubs</p></div>
                <div><p>Recognized across sustainability, community service, debating, and creative writing competitions</p></div>
              </div>
              <div className="quote-card">
                <span className="quote-mark">"</span>
                <p>Strong communication and leadership matter just as much as technical depth in actuarial work.</p>
              </div>
            </article>
          </section>
        </main>

        <footer className="footer panel reveal tilt-panel" id="contact">
          <div className="panel-topline" />
          <p className="section-tag">Contact</p>
          <h2>Open to actuarial, modelling, and strategic problem-solving opportunities.</h2>
          <p className="footer-copy">
            Especially interested in roles and workstreams that combine technical modelling depth
            with systems design, platform thinking, and execution ownership.
          </p>
          <div className="footer-links">
            <a href="mailto:rudrakshd46@gmail.com">rudrakshd46@gmail.com</a>
            <a href="tel:+919711816824">+91 9711816824</a>
            <a href="https://linkedin.com/in/roudraksh-darbari" target="_blank" rel="noreferrer">linkedin.com/in/roudraksh-darbari</a>
            <span>New Delhi, India</span>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
