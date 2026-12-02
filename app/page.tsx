'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { DATA, PROJECTS } from './constants';
import { IntroReplayButton } from './paper-intro';

export default function Home() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('in');
            }, i * 75);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.07 }
    );

    document.querySelectorAll('.rv').forEach((el) => obs.observe(el));

    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* NAV */}
      <nav>
        <div className="nav-brand">
          <div className="logo">
            {DATA.shortName}<span>.</span>
          </div>
          <IntroReplayButton />
        </div>
        <div className="nav-r">
          <Link href="#about">About</Link>
          <Link href="#experience">Work</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#contact" className="nav-hire">
            Hire me ↗
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg-num" aria-hidden="true">
          {DATA.shortName[0]}
        </div>
        <div className="hero-inner">
          <div className="hero-badge">Available for collaboration</div>
          <h1 className="hero-h">
            Backend
            <br />
            engineer
            <br />
            with a <i>builder&apos;s</i>
            <br />
            soul.
          </h1>
          <div className="hero-row">
            <div>
              <p className="hero-sub">{DATA.description}</p>
              <div className="hero-btns">
                <Link href="#projects" className="btn btn-fill">
                  See my work ↗
                </Link>
                <Link href="#contact" className="btn btn-ghost">
                  Say hello
                </Link>
              </div>
            </div>
            <div className="hero-nums">
              <div>
                <div className="hnum-val">{DATA.hackathonWins}</div>
                <div className="hnum-label">Hackathon Wins</div>
              </div>
              <div className="hero-socials">
                <a href={DATA.githubLink} target="_blank" rel="noopener noreferrer" className="h-soc" title="GitHub">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" /></svg>
                </a>
                <a href={DATA.linkedinLink} target="_blank" rel="noopener noreferrer" className="h-soc" title="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a href={DATA.xLink} target="_blank" rel="noopener noreferrer" className="h-soc" title="X (Twitter)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733-16zM4 20l6.768-6.768M20 4l-6.768 6.768" /></svg>
                </a>
                <a href={DATA.gameLink} target="_blank" rel="noopener noreferrer" className="h-soc" title="Play Game">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 12h4M8 10v4M15 13a1 1 0 100-2 1 1 0 000 2zm3-3a1 1 0 100-2 1 1 0 000 2z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="sec sec-alt" id="about">
        <div className="sec-label rv">About</div>
        <h2 className="sec-h rv">
          The short <i>version</i>
        </h2>
        <div className="about-grid">
          <div className="about-left rv">
            <p>
              I am a software developer based in Bangalore. I work at <strong>{DATA.company}</strong> on backend systems — Java, Spring Boot — the kind of work that keeps large things running behind the scenes.
            </p>
            <p>
              I got into building in my final year at <strong>CUSAT</strong>. We were applying to hundreds of companies and realized there was no fair way for anyone to get through thousands of applications. So we built <strong>Sechire</strong>, an AI agent that automated the entire hiring pipeline. This was <strong>2023</strong>, before anyone was talking about AI hiring.
            </p>
            <p>
              At the <strong>Pine Labs hackathon</strong> we built a <strong>voice agent</strong> that detects why a customer dropped off at checkout, calls them, and resolves it on the spot, whether that is a failed OTP, price shock, or a gateway error. Sends a payment link and closes the purchase. We won.
            </p>
            <p>
              <strong>PatchExtreme</strong> started because LinkedIn Patches felt too simple. Combined Tetris with Sudoku, built something harder. <strong>100+ users</strong> coming back daily.
            </p>
            <p>
              Outside of work I do <strong>3D printing</strong>. I am still early and there is a lot I want to build.
            </p>
          </div>
          <div className="about-right rv">
            <div className="arow">
              <span className="ak">Currently</span>
              <span className="av">{DATA.role} @ {DATA.company}</span>
            </div>
            <div className="arow">
              <span className="ak">Location</span>
              <span className="av">{DATA.location}</span>
            </div>
            <div className="arow">
              <span className="ak">Education</span>
              <span className="av">B.Tech CS, CUSAT</span>
            </div>
            <div className="arow">
              <span className="ak">Focus</span>
              <span className="av">Backend, Microservices, AI</span>
            </div>
            <div className="arow">
              <span className="ak">GitHub</span>
              <span className="av">
                <a href={DATA.githubLink} target="_blank" rel="noopener noreferrer">
                  {DATA.github} ↗
                </a>
              </span>
            </div>
            <div className="arow">
              <span className="ak">LinkedIn</span>
              <span className="av">
                <a href={DATA.linkedinLink} target="_blank" rel="noopener noreferrer">
                  {DATA.linkedin} ↗
                </a>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="sec" id="experience">
        <div className="sec-label rv">Experience</div>
        <h2 className="sec-h rv">
          Where I&apos;ve <i>worked</i>
        </h2>

        <div className="exp-item rv">
          <div className="exp-l">
            <div className="exp-co">{DATA.company}</div>
            <div className="exp-dt">July 2025 — Present</div>
            <div className="exp-dt" style={{ marginTop: '0.2rem', color: 'var(--mist)' }}>
              {DATA.location.split(',')[0]}
            </div>
          </div>
          <div>
            <div className="exp-role">{DATA.role}</div>
            <p className="exp-desc">
              Working on Quartz, an AML compliance and fraud detection platform for banking clients. Leading the
              migration to Spring Boot 3.4 and Java 17 — covering 300+ DAO conversions, Hibernate 6 rewrites,
              Oracle-to-PostgreSQL migration, and CI/CD design for a 15-client GitLab deployment.
            </p>
            <div className="chips">
              <span className="chip o">Java 17</span>
              <span className="chip o">Spring Boot 3.x</span>
              <span className="chip">Hibernate 6</span>
              <span className="chip">PostgreSQL</span>
              <span className="chip">Redis</span>
              <span className="chip">AWS</span>
              <span className="chip">GitLab CI</span>
              <span className="chip">Microservices</span>
            </div>
          </div>
        </div>

        <div className="exp-item rv">
          <div className="exp-l">
            <div className="exp-co">NeuroTech Labs</div>
            <div className="exp-dt">December 2024 — May 2025</div>
            <div className="exp-dt" style={{ marginTop: '0.2rem', color: 'var(--mist)' }}>
              Kochi
            </div>
          </div>
          <div>
            <div className="exp-role">Software development engineer intern</div>
            <p className="exp-desc">
              Backend engineering for AI-driven tech products. Contributed to REST API design, system architecture, and
              integration layers across Node.js and Java services.
            </p>
            <div className="chips">
              <span className="chip">Node.js</span>
              <span className="chip">Java</span>
              <span className="chip">ReactJS</span>
              <span className="chip">REST APIs</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="sec sec-alt" id="projects">
        <div className="sec-label rv">Projects</div>
        <h2 className="sec-h rv">
          Things I&apos;ve <i>built</i>
        </h2>

        <div className="proj-grid">
          {PROJECTS.map((p) => (
            <div className="rv" key={p.id}>
              <div className="folder-wrap" onClick={() => window.open(p.links.site, '_blank')}>
                <div className={`folder-tab ${p.color}`}>
                  <span>{p.tab}</span>
                  <span>{p.id}</span>
                </div>
                <div className="folder-body">
                  <div className="folder-title">{p.title}</div>
                  <p className="folder-desc">{p.desc}</p>
                  <div className="browser">
                    <div className="browser-bar">
                      <div className="b-dot r"></div>
                      <div className="b-dot y"></div>
                      <div className="b-dot g"></div>
                      <div className="b-url">{p.url}</div>
                    </div>
                    <div className={`browser-screen ${p.screenClass}`}>
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="scr-img" />
                      ) : (
                        <div className="scr-inner">
                          <div className="scr-line hi"></div>
                          <div className="scr-lines">
                            <div className="scr-line med"></div>
                            <div className="scr-line short"></div>
                            <div className="scr-line"></div>
                          </div>
                          <div className="scr-blocks">
                            <div className={`scr-block ${p.color === 'o' ? 'hl' : p.color === 'g' ? 'gl' : ''}`}></div>
                            <div className="scr-block"></div>
                            <div className="scr-block"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="folder-footer">
                    {p.award && <span className="flink-award">{p.award}</span>}
                    <a
                      href={p.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flink"
                      onClick={(e) => e.stopPropagation()}
                      title="GitHub"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
                      </svg>
                    </a>
                    <a
                      href={p.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flink"
                      onClick={(e) => e.stopPropagation()}
                      title="LinkedIn"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                    <a
                      href={p.links.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flink"
                      onClick={(e) => e.stopPropagation()}
                      title="Visit site"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section className="sec" id="skills">
        <div className="sec-label rv">Skills</div>
        <h2 className="sec-h rv">
          What I <i>work with</i>
        </h2>
        <div className="skills-block">
          <div className="sk-row rv">
            <span className="sk-label">Core Stack</span>
            <div className="sk-pills">
              <span className="sp hi">Java 17</span>
              <span className="sp hi">Spring Boot</span>
              <span className="sp hi">Hibernate / JPA</span>
              <span className="sp">Microservices</span>
              <span className="sp">Node.js</span>
              <span className="sp">ReactJS</span>
              <span className="sp">TypeScript</span>
              <span className="sp">REST APIs</span>
            </div>
          </div>
          <div className="sk-row rv">
            <span className="sk-label">Data &amp; Infra</span>
            <div className="sk-pills">
              <span className="sp hi">PostgreSQL</span>
              <span className="sp hi">Redis</span>
              <span className="sp">Oracle DB</span>
              <span className="sp">Supabase</span>
              <span className="sp">Kafka</span>
            </div>
          </div>
          <div className="sk-row rv">
            <span className="sk-label">Cloud &amp; DevOps</span>
            <div className="sk-pills">
              <span className="sp hi">AWS</span>
              <span className="sp">Azure</span>
              <span className="sp">Docker</span>
              <span className="sp">GitLab CI</span>
              <span className="sp">Cloudflare</span>
            </div>
          </div>
          <div className="sk-row rv">
            <span className="sk-label">AI &amp; Tooling</span>
            <div className="sk-pills">
              <span className="sp hi">Groq API</span>
              <span className="sp">Gemini API</span>
              <span className="sp">NVIDIA NIM</span>
              <span className="sp">LangChain</span>
              <span className="sp">Git</span>
              <span className="sp">Postman</span>
              <span className="sp">IntelliJ</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec" id="contact">
        <div className="sec-label rv" style={{ color: 'rgba(254,252,249,0.35)' }}>
          Contact
        </div>
        <h2 className="contact-h rv">
          Got a project?
          <br />
          Let&apos;s <i>build</i> it.
        </h2>
        <p className="contact-sub rv">
          Open to interesting engineering problems, collaborations, and the occasional hackathon.
        </p>
        <div className="contact-cards rv">
          <a
            href={DATA.linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
            className="cc"
          >
            <div className="cc-icon li">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </div>
            <div className="cc-label">LinkedIn</div>
            <div className="cc-val">{DATA.linkedin}</div>
          </a>
          <a href={DATA.githubLink} target="_blank" rel="noopener noreferrer" className="cc">
            <div className="cc-icon gh">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
              </svg>
            </div>
            <div className="cc-label">GitHub</div>
            <div className="cc-val">{DATA.github}</div>
          </a>
          {DATA.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className="cc">
              <div className="cc-icon em">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div className="cc-label">Email</div>
              <div className="cc-val">{email}</div>
            </a>
          ))}
        </div>
      </section>

      <footer>
        <span className="ft">
          © 2025 <span className="fto">{DATA.name}</span>
        </span>
        <span className="ft">Built with intent. Deployed with caffeine.</span>
      </footer>
    </>
  );
}
