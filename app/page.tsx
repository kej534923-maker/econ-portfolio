"use client";
import { useState, useEffect } from "react";

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""}>
      <div
        style={{
          minHeight: "100vh",
          fontFamily: "'Georgia', 'Times New Roman', serif",
          backgroundColor: dark ? "#0f0f0f" : "#faf8f3",
          color: dark ? "#e8e4d9" : "#1a1a2e",
          transition: "background-color 0.4s, color 0.4s",
        }}
      >
        {/* Nav */}
        <nav
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "18px 48px",
            backgroundColor: dark ? "rgba(15,15,15,0.92)" : "rgba(250,248,243,0.92)",
            backdropFilter: "blur(12px)",
            borderBottom: `1px solid ${dark ? "#2a2a2a" : "#e2ddd4"}`,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "0.05em" }}>KJ</span>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
            {["About", "Experience", "Projects", "Skills", "Contact"].map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase()}`}
                style={{
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  color: dark ? "#a09a8e" : "#5a5a72",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = dark ? "#e8e4d9" : "#1a1a2e")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = dark ? "#a09a8e" : "#5a5a72")}
              >
                {s}
              </a>
            ))}
            <button
              onClick={() => setDark(!dark)}
              style={{
                background: "none",
                border: `1px solid ${dark ? "#3a3a3a" : "#ccc8be"}`,
                borderRadius: 20,
                padding: "4px 14px",
                cursor: "pointer",
                fontSize: 12,
                color: dark ? "#a09a8e" : "#5a5a72",
                letterSpacing: "0.08em",
              }}
            >
              {dark ? "LIGHT" : "DARK"}
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section
          id="about"
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            padding: "120px 48px 80px",
            maxWidth: 1100,
            margin: "0 auto",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s, transform 0.8s",
          }}
        >
          <div style={{ display: "flex", gap: 80, alignItems: "center", width: "100%", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 320px" }}>
              <p
                style={{
                  fontSize: 12,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: dark ? "#6a7fa8" : "#4a6fa8",
                  marginBottom: 16,
                  margin: "0 0 16px",
                }}
              >
                Economist · Analyst · Researcher
              </p>
              <h1
                style={{
                  fontSize: "clamp(40px, 6vw, 72px)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                  margin: "0 0 12px",
                  letterSpacing: "-0.01em",
                }}
              >
                Ke (Jessica) Jia
              </h1>
              <div
                style={{
                  width: 48,
                  height: 2,
                  backgroundColor: dark ? "#4a6fa8" : "#2a4f88",
                  margin: "24px 0",
                }}
              />
              <p
                style={{
                  fontSize: 17,
                  lineHeight: 1.75,
                  color: dark ? "#b0aa9e" : "#3c3c52",
                  maxWidth: 480,
                  margin: "0 0 32px",
                }}
              >
                MS Economics candidate at Northeastern University (GPA 3.89), with hands-on
                experience in investment analysis, data-driven research, and policy-relevant
                econometrics. Passionate about using rigorous quantitative methods to uncover
                insights at the intersection of finance and public economics.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <a
                  href="#contact"
                  style={{
                    padding: "12px 28px",
                    backgroundColor: dark ? "#2a4f88" : "#1a3a6e",
                    color: "#fff",
                    borderRadius: 4,
                    textDecoration: "none",
                    fontSize: 13,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    transition: "background-color 0.2s",
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.backgroundColor = "#2a5aa8")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.backgroundColor = dark ? "#2a4f88" : "#1a3a6e")}
                >
                  Get in touch
                </a>
                <a
                  href="#projects"
                  style={{
                    padding: "12px 28px",
                    border: `1px solid ${dark ? "#3a3a4a" : "#c0bbb0"}`,
                    color: dark ? "#b0aa9e" : "#3c3c52",
                    borderRadius: 4,
                    textDecoration: "none",
                    fontSize: 13,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  View work
                </a>
              </div>
            </div>

            {/* Photo placeholder */}
            <div style={{ flex: "0 0 260px" }}>
              <div
                style={{
                  width: 260,
                  height: 320,
                  borderRadius: 8,
                  backgroundColor: dark ? "#1e1e2a" : "#e8e4d9",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `1px solid ${dark ? "#2a2a3a" : "#d4cfc4"}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="24" r="14" fill={dark ? "#3a3a4a" : "#c8c3b8"} />
                  <ellipse cx="32" cy="56" rx="22" ry="14" fill={dark ? "#3a3a4a" : "#c8c3b8"} />
                </svg>
                <p
                  style={{
                    marginTop: 12,
                    fontSize: 12,
                    color: dark ? "#4a4a5a" : "#9a9a8a",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Add your photo
                </p>
                <p style={{ fontSize: 11, color: dark ? "#3a3a4a" : "#aba99a", marginTop: 4 }}>
                  Replace in /public/headshot.jpg
                </p>
              </div>
            </div>
          </div>
        </section>

        <Divider dark={dark} />

        {/* Experience */}
        <section id="experience" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px" }}>
          <SectionLabel dark={dark} text="Experience" />
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>
            <ExpCard
              dark={dark}
              role="Administrative Assistant"
              org="Admissions Office, Beijing Normal-Hong Kong Baptist University"
              loc="Zhuhai, China"
              date="Apr 2025 – Jul 2025"
              bullets={[
                "Managed and analyzed 3,000+ applicant records across multiple admission cycles.",
                "Handled 200+ hotline and in-person inquiries on program requirements and timelines.",
                "Produced 10+ data-driven promotional materials and WeChat posts for outreach.",
                "Prepared weekly enrollment reports on applicant profiles and acceptance trends.",
              ]}
            />
            <ExpCard
              dark={dark}
              role="Investment Analyst Intern"
              org="Xi'an Qujiang Culture Real Estate Investment Management Co., Ltd."
              loc="Xi'an, China"
              date="Jun 2023 – Jul 2023"
              bullets={[
                "Supported 2 urban renewal & real estate financing transactions (~USD 120M aggregate capital).",
                "Assisted LP equity transfer procedures, coordinating with banks and the local AMR.",
                "Conducted credit and legal due diligence on 5+ project entities via public databases.",
                "Managed document control and compliance workflows for 10+ investment agreements.",
              ]}
            />
          </div>
        </section>

        <Divider dark={dark} />

        {/* Projects */}
        <section id="projects" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px" }}>
          <SectionLabel dark={dark} text="Projects" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 }}>
            <ProjectCard
              dark={dark}
              title="Time Series Diagnostics & Decomposition Toolkit"
              date="2025"
              tools={["Python", "statsmodels", "pandas"]}
              desc="Production-grade diagnosis-first workflow for time series analysis. Implemented STL decomposition with log-transform correction, ADF/KPSS stationarity testing, MSTL for multi-seasonal data, structural break detection via PELT algorithm, and block bootstrap for trend uncertainty quantification."
              github="https://github.com/kej534923-maker/ECON5200-Applied-Data-Analytics/tree/main/Lab20"
            />
            <ProjectCard
              dark={dark}
              title="FedSpeak: Time Series Forecasting — ARIMA, GARCH & Bootstrap"
              date="2025"
              tools={["Python", "statsmodels", "GARCH", "pandas"]}
              desc="Rebuilt a flawed ARIMA pipeline into a SARIMA framework with seasonal differencing and Ljung-Box residual diagnostics. Modeled S&P 500 volatility using GARCH(1,1) (α+β ≈ 0.983, shock half-life ~40 days). Implemented MASE-based evaluation and expanding-window backtesting."
              github="https://github.com/kej534923-maker/ECON5200-Applied-Data-Analytics/tree/main/Lab21"
            />
            <ProjectCard
              dark={dark}
              title="FedSpeak 2.0 — NLP Pipeline for Central Bank Communications"
              date="2025"
              tools={["Python", "NLTK", "scikit-learn", "sentence-transformers"]}
              desc="Built a production-grade NLP pipeline to extract policy signals from FOMC minutes. Replaced Harvard GI dictionary with Loughran-McDonald financial lexicon. TF-IDF achieved AUC 0.82 vs 0.78 for sentence embeddings, demonstrating that interpretable term-frequency features better capture policy-relevant language."
              github="https://github.com/kej534923-maker/ECON5200-Applied-Data-Analytics/tree/main/Lab23"
            />
          </div>
        </section>

        <Divider dark={dark} />

        {/* Skills */}
        <section id="skills" style={{ maxWidth: 900, margin: "0 auto", padding: "80px 48px" }}>
          <SectionLabel dark={dark} text="Skills" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32 }}>
            <SkillGroup
              dark={dark}
              title="Econometrics & Stats"
              skills={["Stata", "R", "SPSS", "EViews", "MATLAB"]}
            />
            <SkillGroup
              dark={dark}
              title="Data & Programming"
              skills={["Python", "pandas", "scikit-learn", "SQL", "Plotly", "Git"]}
            />
            <SkillGroup
              dark={dark}
              title="Research Methods"
              skills={["Panel Data Models", "Fixed Effects", "Mediation Analysis", "Due Diligence", "Data Integration"]}
            />
            <SkillGroup
              dark={dark}
              title="Productivity"
              skills={["Excel", "PowerPoint", "Google Sheets", "Microsoft Office"]}
            />
          </div>
        </section>

        <Divider dark={dark} />

        {/* Contact */}
        <section
          id="contact"
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "80px 48px 120px",
            textAlign: "center",
          }}
        >
          <SectionLabel dark={dark} text="Contact" center />
          <p
            style={{
              fontSize: 16,
              color: dark ? "#8a8a9a" : "#5a5a72",
              maxWidth: 440,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            Open to research collaborations, internships, and full-time roles in economics,
            finance, and data analytics.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
            <a
              href="mailto:jia.k1@northeastern.edu"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                backgroundColor: dark ? "#1e1e2a" : "#fff",
                border: `1px solid ${dark ? "#2a2a3a" : "#d4cfc4"}`,
                borderRadius: 6,
                textDecoration: "none",
                color: dark ? "#e8e4d9" : "#1a1a2e",
                fontSize: 14,
              }}
            >
              ✉ jia.k1@northeastern.edu
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "14px 28px",
                backgroundColor: dark ? "#1e2a3a" : "#e8f0fb",
                border: `1px solid ${dark ? "#2a3a4a" : "#b8d0f0"}`,
                borderRadius: 6,
                textDecoration: "none",
                color: dark ? "#7aaad8" : "#1a4a8e",
                fontSize: 14,
              }}
            >
              ↗ LinkedIn
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            padding: "24px",
            fontSize: 12,
            color: dark ? "#3a3a4a" : "#b0aa9e",
            borderTop: `1px solid ${dark ? "#1a1a2a" : "#e2ddd4"}`,
            letterSpacing: "0.06em",
          }}
        >
          © 2025 Ke (Jessica) Jia · Boston, MA
        </footer>
      </div>
    </div>
  );
}

function Divider({ dark }: { dark: boolean }) {
  return (
    <div
      style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "0 48px",
        borderTop: `1px solid ${dark ? "#1e1e2a" : "#e8e4d9"}`,
      }}
    />
  );
}

function SectionLabel({ dark, text, center }: { dark: boolean; text: string; center?: boolean }) {
  return (
    <div style={{ marginBottom: 40, textAlign: center ? "center" : "left" }}>
      <p
        style={{
          fontSize: 11,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: dark ? "#4a6fa8" : "#3a5f98",
          margin: "0 0 8px",
        }}
      >
        {text}
      </p>
      <div
        style={{
          width: 32,
          height: 1,
          backgroundColor: dark ? "#2a4f78" : "#2a4f88",
          margin: center ? "0 auto" : "0",
        }}
      />
    </div>
  );
}

function ExpCard({
  dark, role, org, loc, date, bullets,
}: {
  dark: boolean; role: string; org: string; loc: string; date: string; bullets: string[];
}) {
  return (
    <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
      <div style={{ flex: "0 0 160px", minWidth: 120 }}>
        <p style={{ fontSize: 12, color: dark ? "#5a6a88" : "#4a5a78", margin: 0, lineHeight: 1.5 }}>{date}</p>
        <p style={{ fontSize: 12, color: dark ? "#4a4a5a" : "#8a8a9a", margin: "4px 0 0", lineHeight: 1.5 }}>{loc}</p>
      </div>
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 4px", letterSpacing: "-0.01em" }}>{role}</h3>
        <p style={{ fontSize: 13, color: dark ? "#6a7fa8" : "#4a5a88", margin: "0 0 16px", fontStyle: "italic" }}>{org}</p>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {bullets.map((b, i) => (
            <li key={i} style={{ fontSize: 14, lineHeight: 1.75, color: dark ? "#a0a09a" : "#3c3c50", marginBottom: 6 }}>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectCard({
  dark, title, date, tools, desc, placeholder, github,
}: {
  dark: boolean; title: string; date: string; tools: string[]; desc: string; placeholder?: boolean; github?: string;
}) {
  return (
    <div
      style={{
        padding: "28px 28px 24px",
        backgroundColor: dark ? "#141420" : "#fff",
        border: `1px solid ${dark ? "#1e1e2a" : "#e2ddd4"}`,
        borderRadius: 8,
        opacity: placeholder ? 0.5 : 1,
        borderStyle: placeholder ? "dashed" : "solid",
        transition: "border-color 0.2s, box-shadow 0.2s",
        display: "flex",
        flexDirection: "column",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = dark ? "#2a4f78" : "#6a9ad8";
        (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = dark ? "#1e1e2a" : "#e2ddd4";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, margin: 0, lineHeight: 1.4, flex: 1, paddingRight: 8 }}>{title}</h3>
        <span style={{ fontSize: 12, color: dark ? "#4a4a5a" : "#9a9a8a", flexShrink: 0 }}>{date}</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
        {tools.map((t) => (
          <span key={t} style={{ fontSize: 11, padding: "3px 10px", backgroundColor: dark ? "#1e2a3a" : "#e8f0fb", color: dark ? "#6a9ad8" : "#2a4a88", borderRadius: 20, letterSpacing: "0.04em" }}>
            {t}
          </span>
        ))}
      </div>
      <p style={{ fontSize: 14, lineHeight: 1.7, color: dark ? "#8a8a9a" : "#5a5a6a", margin: "0 0 16px", flex: 1 }}>{desc}</p>
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: dark ? "#6a9ad8" : "#2a4a88", textDecoration: "none", letterSpacing: "0.06em" }}>
          ↗ View on GitHub
        </a>
      )}
    </div>
  );
}

function SkillGroup({ dark, title, skills }: { dark: boolean; title: string; skills: string[] }) {
  return (
    <div>
      <p
        style={{
          fontSize: 12,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: dark ? "#4a6fa8" : "#3a5f98",
          margin: "0 0 14px",
          fontFamily: "'Georgia', serif",
        }}
      >
        {title}
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {skills.map((s) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 4, height: 4, borderRadius: "50%", backgroundColor: dark ? "#2a4f78" : "#3a6fa8", flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: dark ? "#b0aa9e" : "#2a2a3e" }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
