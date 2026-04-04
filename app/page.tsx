'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { DATA } from './constants';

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
        <div className="logo">
          {DATA.shortName}<span>.</span>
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
                <div className="hnum-val">{DATA.experienceYears}</div>
                <div className="hnum-label">Years Exp</div>
              </div>
              <div>
                <div className="hnum-val">{DATA.hackathonWins}</div>
                <div className="hnum-label">Hackathon Wins</div>
              </div>
              <div>
                <div className="hnum-val">{DATA.cgpa}</div>
                <div className="hnum-label">CGPA</div>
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
              Software developer at <strong>{DATA.company}</strong>, currently leading the &quot;New Horizon&quot;
              migration of Quartz — a banking fraud and compliance platform — to Spring Boot 3.x, Java 17, and Hibernate 6.
              The scope covers 300+ DAO files, Oracle-to-PostgreSQL rewrites, and CI/CD for 15 enterprise clients.
            </p>
            <p>
              Outside of {DATA.company}, I build things that interest me. <strong>OpenClaw</strong> is my locally-run agentic AI
              framework, testing LLM providers from Groq to NVIDIA NIM. <strong>Patches+</strong> is a web-based daily
              puzzle game with a Bayesian world ranking system, in active development.
            </p>
            <p>
              Graduated from <strong>CUSAT</strong> with a {DATA.cgpa} CGPA. Won Makeathon 5.0 with Sechire, an AI hiring assistant.
              Won the Pine Labs Playground Hackathon with an agentic payments workflow.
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
              <span className="av">B.Tech CS, CUSAT — {DATA.cgpa}</span>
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
            <div className="exp-dt">2023 — Present</div>
            <div className="exp-dt" style={{ marginTop: '0.2rem', color: 'var(--mist)' }}>
              {DATA.location.split(',')[0]}
            </div>
          </div>
          <div>
            <div className="exp-role">{DATA.role}</div>
            <p className="exp-desc">
              Core developer on Quartz, a compliance and fraud detection platform for banking clients. Leading the &quot;New
              Horizon&quot; migration to Spring Boot 3.4 and Java 17 — covering 300+ DAO conversions, Hibernate 6 rewrites,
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
            <div className="exp-dt">2022 — 2023</div>
            <div className="exp-dt" style={{ marginTop: '0.2rem', color: 'var(--mist)' }}>
              Kochi
            </div>
          </div>
          <div>
            <div className="exp-role">{DATA.role}</div>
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
          {/* Sechire */}
          <div className="rv">
            <div className="folder-wrap" onClick={() => window.open(DATA.githubLink, '_blank')}>
              <div className="folder-tab o">
                <span>Sechire</span>
                <span>01</span>
              </div>
              <div className="folder-body">
                <div className="folder-title">Sechire — AI Hiring Assistant</div>
                <p className="folder-desc">
                  AI-powered hiring assistant with intelligent resume parsing, candidate scoring, and recruiter workflow
                  automation.
                </p>
                <div className="browser">
                  <div className="browser-bar">
                    <div className="b-dot r"></div>
                    <div className="b-dot y"></div>
                    <div className="b-dot g"></div>
                    <div className="b-url">sechire.app</div>
                  </div>
                  <div className="browser-screen scr-sechire">
                    <div className="scr-inner">
                      <div className="scr-line hi"></div>
                      <div className="scr-lines">
                        <div className="scr-line med"></div>
                        <div className="scr-line short"></div>
                        <div className="scr-line"></div>
                      </div>
                      <div className="scr-blocks">
                        <div className="scr-block hl"></div>
                        <div className="scr-block"></div>
                        <div className="scr-block"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="folder-footer">
                  <span className="flink-award">🏆 Makeathon 5.0 Winner</span>
                  <a
                    href={DATA.githubLink}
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
                    href={DATA.linkedinLink}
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
                    href={DATA.githubLink}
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

          {/* Pine Labs */}
          <div className="rv">
            <div className="folder-wrap" onClick={() => window.open(DATA.githubLink, '_blank')}>
              <div className="folder-tab g">
                <span>AI Payments</span>
                <span>02</span>
              </div>
              <div className="folder-body">
                <div className="folder-title">AI Payment Workflow</div>
                <p className="folder-desc">
                  Multi-agent agentic AI system for autonomous payment routing, fraud detection, and approval flows.
                </p>
                <div className="browser">
                  <div className="browser-bar">
                    <div className="b-dot r"></div>
                    <div className="b-dot y"></div>
                    <div className="b-dot g"></div>
                    <div className="b-url">pinelabs-demo.app</div>
                  </div>
                  <div className="browser-screen scr-pine">
                    <div className="scr-inner">
                      <div className="scr-line hi"></div>
                      <div className="scr-lines">
                        <div className="scr-line short"></div>
                        <div className="scr-line med"></div>
                        <div className="scr-line short"></div>
                      </div>
                      <div className="scr-blocks">
                        <div className="scr-block gl"></div>
                        <div className="scr-block gl"></div>
                        <div className="scr-block"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="folder-footer">
                  <span className="flink-award">🏆 Pine Labs Winner</span>
                  <a
                    href={DATA.githubLink}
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
                    href={DATA.linkedinLink}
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
                    href={DATA.githubLink}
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

          {/* OpenClaw */}
          <div className="rv">
            <div className="folder-wrap" onClick={() => window.open(DATA.githubLink, '_blank')}>
              <div className="folder-tab k">
                <span>OpenClaw</span>
                <span>03</span>
              </div>
              <div className="folder-body">
                <div className="folder-title">OpenClaw — Agentic AI Framework</div>
                <p className="folder-desc">
                  Locally-run agentic AI framework for experimenting with Groq, NVIDIA NIM, and Gemini APIs at inference
                  speed.
                </p>
                <div className="browser">
                  <div className="browser-bar">
                    <div className="b-dot r"></div>
                    <div className="b-dot y"></div>
                    <div className="b-dot g"></div>
                    <div className="b-url">openclaw.local</div>
                  </div>
                  <div className="browser-screen scr-openclaw">
                    <div className="scr-inner">
                      <div className="scr-line hi" style={{ background: 'rgba(255,85,0,0.6)' }}></div>
                      <div className="scr-lines">
                        <div className="scr-line"></div>
                        <div className="scr-line med"></div>
                        <div className="scr-line short"></div>
                        <div className="scr-line med"></div>
                      </div>
                      <div className="scr-blocks">
                        <div className="scr-block" style={{ background: 'rgba(255,85,0,0.2)' }}></div>
                        <div className="scr-block"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="folder-footer">
                  <a
                    href={DATA.githubLink}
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
                    href={DATA.linkedinLink}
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
                    href={DATA.githubLink}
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

          {/* Patches+ */}
          <div className="rv">
            <div className="folder-wrap" onClick={() => window.open(DATA.githubLink, '_blank')}>
              <div className="folder-tab o">
                <span>Patches+</span>
                <span>04</span>
              </div>
              <div className="folder-body">
                <div className="folder-title">Patches+ — Daily Puzzle Game</div>
                <p className="folder-desc">
                  Web-based daily puzzle game with Bayesian world ranking, Google OAuth, and a React/Supabase stack on
                  Cloudflare.
                </p>
                <div className="browser">
                  <div className="browser-bar">
                    <div className="b-dot r"></div>
                    <div className="b-dot y"></div>
                    <div className="b-dot g"></div>
                    <div className="b-url">patchesplus.app</div>
                  </div>
                  <div className="browser-screen scr-patches">
                    <div
                      className="scr-inner"
                      style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.2)' }}
                    >
                      <div className="scr-line hi" style={{ background: 'rgba(255,255,255,0.8)' }}></div>
                      <div className="scr-lines">
                        <div className="scr-line" style={{ background: 'rgba(255,255,255,0.3)' }}></div>
                        <div className="scr-line med" style={{ background: 'rgba(255,255,255,0.25)' }}></div>
                      </div>
                      <div className="scr-blocks">
                        <div className="scr-block" style={{ background: 'rgba(255,255,255,0.2)' }}></div>
                        <div className="scr-block" style={{ background: 'rgba(255,255,255,0.2)' }}></div>
                        <div className="scr-block" style={{ background: 'rgba(255,255,255,0.2)' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="folder-footer">
                  <a
                    href={DATA.githubLink}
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
                    href={DATA.linkedinLink}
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
                    href={DATA.githubLink}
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
          <a href={`mailto:${DATA.email}`} className="cc">
            <div className="cc-icon em">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <div className="cc-label">Email</div>
            <div className="cc-val">{DATA.email}</div>
          </a>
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
