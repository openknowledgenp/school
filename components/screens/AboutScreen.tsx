"use client";
import Image from "@/components/Img";
import { useState } from "react";

export default function AboutScreen() {
  const [form, setForm] = useState({ name: "", org: "", email: "", type: "", message: "" });

  const handleSubmit = () => {
    const subject = encodeURIComponent("Contact via OKN School website");
    const body = encodeURIComponent(
      `Name: ${form.name}\nOrganisation: ${form.org}\nEmail: ${form.email}\nType of enquiry: ${form.type}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:info@oknp.org?subject=${subject}&body=${body}`);
  };

  return (
    <div className="animate-fade-up">

      {/* ── About us — white ─────────────────────────────────────── */}
      <section style={{ background: "#fff", padding: "68px 0 80px" }}>
        <div
          className="rg-2"
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "0 28px",
            gap: 56,
            alignItems: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                color: "#717FDA",
                marginBottom: 12,
              }}
            >
              About us
            </div>
            <h1
              className="font-display"
              style={{
                fontSize: "clamp(32px,4.2vw,48px)",
                margin: "0 0 20px",
                letterSpacing: "-0.025em",
                fontWeight: 800,
                lineHeight: 1.08,
              }}
            >
              A community for{" "}
              <span style={{ color: "#717FDA" }}>open knowledge</span>{" "}
              in Nepal
            </h1>
            <p style={{ fontSize: 17, lineHeight: 1.64, color: "#454953", margin: "0 0 16px" }}>
              Open Knowledge Foundation Nepal is the Nepal chapter of the global
              Open Knowledge Network. Since 2013, we have helped people turn raw
              information into clear decisions, training youth, women, journalists,
              civil society, small enterprises and local government officials to
              work with data confidently, use digital tools safely and approach AI
              critically.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.64, color: "#5A636B", margin: 0 }}>
              Everything we build is openly licensed and rooted in local contexts.
              Through free courses, open resources and community projects, we help
              people across the country find, understand and act on data with
              confidence.
            </p>
          </div>

          <div
            className="mobile-hidden"
            style={{
              aspectRatio: "3/2",
              borderRadius: 24,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <Image
              src="/uploads/wid-conference-2025.jpg"
              alt="Women in Data Conference 2025 Nepal"
              fill
              style={{ objectFit: "cover", objectPosition: "center 30%" }}
            />
          </div>
        </div>
      </section>

      {/* ── What we do — gray ────────────────────────────────────── */}
      <section style={{ padding: "80px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "#00CFA3",
              marginBottom: 12,
            }}
          >
            What we do
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(26px,3.2vw,36px)",
              margin: "0 0 20px",
              letterSpacing: "-0.02em",
              maxWidth: "22em",
            }}
          >
            Three connected areas of work
          </h2>
          <p
            style={{
              fontSize: 17,
              lineHeight: 1.7,
              color: "#454953",
              maxWidth: "56em",
              margin: "0 0 40px",
            }}
          >
            Our work spans three connected areas. We run literacy programmes —
            courses, workshops, bootcamps, fellowships and hackdays in data,
            digital and AI literacy. We publish open resources — handbooks,
            curricula, toolkits and datasets, increasingly in both Nepali and
            English. And we maintain open infrastructure — public data platforms
            and tools that put real Nepali data within everyone&apos;s reach.
          </p>
          <div className="rg-3" style={{ gap: 20 }}>
            {[
              {
                color: "#38D8FC",
                bg: "rgba(56,216,252,.1)",
                icon: "/uploads/training.png",
                title: "Literacy programmes",
                desc: "Courses, workshops, bootcamps, fellowships and hackdays covering data, digital tools and artificial intelligence.",
              },
              {
                color: "#00CFA3",
                bg: "rgba(0,207,163,.1)",
                icon: "/uploads/reproducible-research.png",
                title: "Open resources",
                desc: "Handbooks, curricula, toolkits and datasets, openly licensed and increasingly available in both Nepali and English.",
              },
              {
                color: "#717FDA",
                bg: "rgba(113,127,218,.1)",
                icon: "/uploads/governance.png",
                title: "Open infrastructure",
                desc: "Public data platforms and tools that make real Nepali data accessible and usable for everyone.",
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04),0 4px 16px rgba(0,0,0,0.05)",
                  borderRadius: 18,
                  padding: 26,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    background: item.bg,
                    border: `1.5px solid ${item.color}40`,
                    boxShadow: `0 0 0 5px ${item.color}15, 0 6px 20px ${item.color}28`,
                    marginBottom: 18,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image src={item.icon} alt="" fill style={{ objectFit: "contain", padding: 11 }} />
                </div>
                <h4 className="font-display" style={{ margin: "0 0 8px", fontSize: 18 }}>
                  {item.title}
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#5A636B", lineHeight: 1.58 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we stand for — white ────────────────────────────── */}
      <section style={{ background: "#fff", padding: "80px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: ".08em",
              textTransform: "uppercase",
              color: "#717FDA",
              marginBottom: 12,
            }}
          >
            What we stand for
          </div>
          <h2
            className="font-display"
            style={{
              fontSize: "clamp(26px,3.2vw,36px)",
              margin: "0 0 36px",
              letterSpacing: "-0.02em",
            }}
          >
            Our values
          </h2>
          <div className="rg-3" style={{ gap: 20 }}>
            {[
              {
                color: "#00CFA3",
                bg: "rgba(0,207,163,.1)",
                icon: "/uploads/mission.png",
                title: "Open by default",
                desc: "Every course, slide deck, toolkit and dataset we publish is freely licensed, so any teacher, journalist or community leader can pick it up and run their own session.",
              },
              {
                color: "#38D8FC",
                bg: "rgba(56,216,252,.1)",
                icon: "/uploads/impact.png",
                title: "Practical and local",
                desc: "We teach with real datasets, stories and examples, increasingly in both Nepali and English.",
              },
              {
                color: "#717FDA",
                bg: "rgba(113,127,218,.1)",
                icon: "/uploads/connect-community.png",
                title: "Inclusive community",
                desc: "We focus on people often left out of data and tech: women, youth in provinces beyond the major cities, persons with disabilities and underserved local governments.",
              },
            ].map((v) => (
              <div
                key={v.title}
                style={{
                  background: "#fff",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.04),0 4px 16px rgba(0,0,0,0.05)",
                  borderRadius: 18,
                  padding: 26,
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    background: v.bg,
                    border: `1.5px solid ${v.color}40`,
                    boxShadow: `0 0 0 5px ${v.color}15, 0 6px 20px ${v.color}28`,
                    marginBottom: 18,
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image src={v.icon} alt="" fill style={{ objectFit: "contain", padding: 11 }} />
                </div>
                <h4 className="font-display" style={{ margin: "0 0 8px", fontSize: 18 }}>
                  {v.title}
                </h4>
                <p style={{ margin: 0, fontSize: 14, color: "#5A636B", lineHeight: 1.55 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Part of a global network — teal tint ─────────────────── */}
      <section style={{ background: "rgba(56,216,252,0.05)", padding: "80px 0" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <div
            className="rg-2"
            style={{ gap: 64, alignItems: "flex-start" }}
          >
            {/* Left: heading + network pills */}
            <div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#38D8FC",
                  marginBottom: 16,
                }}
              >
                Part of a global network
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(26px,3.2vw,38px)",
                  margin: "0 0 28px",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.12,
                }}
              >
                Connected to the world,{" "}
                <span style={{ color: "#38D8FC" }}>rooted in Nepal</span>
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                {[
                  { label: "Open Knowledge Foundation", color: "#38D8FC" },
                  { label: "School of Data", color: "#717FDA" },
                  { label: "Open Data Day", color: "#00CFA3" },
                  { label: "Open Data Handbook", color: "#00CFA3" },
                  { label: "Open Data Editor", color: "#38D8FC" },
                ].map((n) => (
                  <span
                    key={n.label}
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: n.color,
                      background: n.color + "18",
                      border: `1px solid ${n.color}40`,
                      padding: "7px 15px",
                      borderRadius: 999,
                    }}
                  >
                    {n.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: body paragraph */}
            <p
              style={{
                fontSize: 17,
                lineHeight: 1.78,
                color: "#454953",
                margin: 0,
                paddingTop: 4,
              }}
            >
              We work alongside{" "}
              <strong style={{ color: "#15161A" }}>Open Knowledge Foundation</strong>{" "}
              and its chapters worldwide, co-hosting global events like{" "}
              <strong style={{ color: "#15161A" }}>Open Data Day</strong>, contributing
              to the international{" "}
              <strong style={{ color: "#15161A" }}>Open Data Handbook</strong>, and
              bringing tools like the{" "}
              <strong style={{ color: "#15161A" }}>Open Data Editor</strong> to
              communities across Nepal and the wider Asia-Pacific region. This learning
              platform carries that mission forward as part of the{" "}
              <strong style={{ color: "#15161A" }}>School of Data</strong>, the global
              community that helps people use data effectively, adapted here for Nepal.
            </p>
          </div>
        </div>
      </section>

      {/* ── Get in touch — gray ───────────────────────────────────── */}
      <section style={{ padding: "0 0 96px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
          <div
            className="rg-2 inset-card"
            style={{
              background: "linear-gradient(120deg,#39406E,#15161A)",
              borderRadius: 28,
              color: "#fff",
              gap: 48,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: "radial-gradient(rgba(255,255,255,.18) 1.5px,transparent 1.5px)",
                backgroundSize: "26px 26px",
                opacity: 0.4,
                pointerEvents: "none",
              }}
            />
            <div style={{ position: "relative" }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  color: "#38D8FC",
                  marginBottom: 12,
                }}
              >
                Get in touch
              </div>
              <h2
                className="font-display"
                style={{
                  fontSize: "clamp(26px,3.2vw,38px)",
                  margin: "0 0 16px",
                  letterSpacing: "-0.02em",
                }}
              >
                Work with us
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  opacity: 0.9,
                  margin: "0 0 28px",
                  maxWidth: "30em",
                }}
              >
                Want to partner, request a training, or just say hello? Fill in
                the form and we will get back to you within three working days.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { icon: "✉", content: <a href="mailto:info@oknp.org" style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>info@oknp.org</a> },
                  { icon: "📍", content: <span style={{ fontWeight: 600, fontSize: 15 }}>Kathmandu, Nepal</span> },
                  { icon: "🌐", content: <a href="https://oknp.org" target="_blank" rel="noopener noreferrer" style={{ color: "#fff", fontWeight: 600, fontSize: 15 }}>oknp.org</a> },
                ].map((item) => (
                  <div key={item.icon} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        background: "rgba(56,216,252,.2)",
                        color: "#38D8FC",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontSize: 15,
                      }}
                    >
                      {item.icon}
                    </span>
                    {item.content}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
              <input
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{ border: "none", borderRadius: 12, padding: "14px 18px", fontSize: 15, outline: "none" }}
              />
              <input
                placeholder="Organisation"
                value={form.org}
                onChange={(e) => setForm({ ...form, org: e.target.value })}
                style={{ border: "none", borderRadius: 12, padding: "14px 18px", fontSize: 15, outline: "none" }}
              />
              <input
                placeholder="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{ border: "none", borderRadius: 12, padding: "14px 18px", fontSize: 15, outline: "none" }}
              />
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                style={{
                  border: "none",
                  borderRadius: 12,
                  padding: "14px 18px",
                  fontSize: 15,
                  outline: "none",
                  color: form.type ? "#15161A" : "#828893",
                }}
              >
                <option value="">Type of enquiry</option>
                <option>Training request</option>
                <option>Partnership</option>
                <option>General enquiry</option>
                <option>Other</option>
              </select>
              <textarea
                placeholder="Tell us how we can help — include any details about your team, location or timing."
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                style={{
                  border: "none",
                  borderRadius: 12,
                  padding: "14px 18px",
                  fontSize: 15,
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
              <button
                onClick={handleSubmit}
                style={{
                  background: "#38D8FC",
                  color: "#06303C",
                  padding: 16,
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                Send message →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
