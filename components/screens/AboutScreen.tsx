"use client";
import Image from "@/components/Img";
import ContactSection from "@/components/ContactSection";
import Reveal from "@/components/Reveal";

const AREAS = [
  {
    title: "Literacy programmes",
    desc: "Courses, workshops, bootcamps, fellowships and hackdays covering data, digital tools and artificial intelligence.",
  },
  {
    title: "Open resources",
    desc: "Handbooks, curricula, toolkits and datasets, openly licensed and increasingly available in both Nepali and English.",
  },
  {
    title: "Open infrastructure",
    desc: "Public data platforms and tools that make real Nepali data accessible and usable for everyone.",
  },
];

const VALUES = [
  {
    title: "Open by default",
    desc: "Every course, slide deck, toolkit and dataset we publish is freely licensed, so any teacher, journalist or community leader can pick it up and run their own session.",
  },
  {
    title: "Practical and local",
    desc: "We teach with real datasets, stories and examples, increasingly in both Nepali and English.",
  },
  {
    title: "Inclusive community",
    desc: "We focus on people often left out of data and tech: women, youth in provinces beyond the major cities, persons with disabilities and underserved local governments.",
  },
];

const NETWORK = [
  { label: "Open Knowledge Foundation", color: "var(--cyan)" },
  { label: "School of Data", color: "var(--violet)" },
  { label: "Open Data Day", color: "var(--lime)" },
  { label: "Open Data Handbook", color: "var(--lime)" },
  { label: "Open Data Editor", color: "var(--cyan)" },
];

export default function AboutScreen() {
  return (
    <div className="animate-fade-up">
      {/* ── About us ─────────────────────────────────────────────── */}
      <section className="section--hero">
        <div className="wrap rg-2" style={{ gap: 64, alignItems: "center" }}>
          <div>
            <div className="eyebrow">About us</div>
            <h1 className="t-h1" style={{ marginBottom: 24 }}>
              A community for open knowledge in Nepal
            </h1>
            <p className="t-lead" style={{ marginBottom: 18 }}>
              Open Knowledge Foundation Nepal is the Nepal chapter of the global
              Open Knowledge Network. Since 2017, we have helped people turn raw
              information into clear decisions, training youth, women, journalists,
              civil society, small enterprises and local government officials to
              work with data confidently, use digital tools safely and approach AI
              critically.
            </p>
            <p className="t-body" style={{ maxWidth: "36em" }}>
              Everything we build is openly licensed and rooted in local contexts.
              Through free courses, open resources and community projects, we help
              people across the country find, understand and act on data with
              confidence.
            </p>
          </div>

          <figure style={{ margin: 0 }}>
            <div className="photo photo--zoom" style={{ aspectRatio: "3/2" }}>
              <Image
                src="/uploads/wid-conference-2025.jpg"
                alt="Women in Data Conference 2025 Nepal"
                fill
                style={{ objectFit: "cover", objectPosition: "center 30%" }}
              />
            </div>
            <figcaption className="photo-caption">Women in Data Conference 2025</figcaption>
          </figure>
        </div>
      </section>

      {/* ── What we do ───────────────────────────────────────────── */}
      <section className="section section--surface">
        <div className="wrap">
          <div className="section-head" style={{ maxWidth: "52rem" }}>
            <div className="eyebrow">What we do</div>
            <h2 className="t-h2" style={{ marginBottom: 18 }}>
              Three connected areas of work
            </h2>
            <p className="t-lead" style={{ maxWidth: "none" }}>
              Our work spans three connected areas. We run literacy programmes:
              courses, workshops, bootcamps, fellowships and hackdays in data,
              digital and AI literacy. We publish open resources: handbooks,
              curricula, toolkits and datasets, increasingly in both Nepali and
              English. And we maintain open infrastructure: public data platforms
              and tools that put real Nepali data within everyone&apos;s reach.
            </p>
          </div>
          <div className="rg-3" style={{ gap: 40 }}>
            {AREAS.map((a, i) => (
              <Reveal as="article" key={a.title} className="col-rule" delay={i * 90}>
                <div className="index" style={{ marginBottom: 16 }}>
                  0{i + 1}
                </div>
                <h3 className="t-h3" style={{ marginBottom: 10 }}>
                  {a.title}
                </h3>
                <p className="t-body">{a.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── What we stand for ────────────────────────────────────── */}
      <section className="section">
        <div className="wrap rg-split" style={{ gap: 64 }}>
          <div>
            <div className="eyebrow">What we stand for</div>
            <h2 className="t-h2">Our values</h2>
          </div>
          <div className="rows">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} className="row" delay={i * 90}>
                <span className="index" style={{ paddingTop: 4 }}>
                  0{i + 1}
                </span>
                <div>
                  <h3 className="t-h3" style={{ marginBottom: 8 }}>
                    {v.title}
                  </h3>
                  <p className="t-body">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Part of a global network ─────────────────────────────── */}
      <section className="section section--tint">
        <div className="wrap rg-2" style={{ gap: 64, alignItems: "start" }}>
          <div>
            <div className="eyebrow">Part of a global network</div>
            <h2 className="t-h2" style={{ marginBottom: 28 }}>
              Connected to the world, rooted in Nepal
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {NETWORK.map((n) => (
                <span key={n.label} className="chip">
                  <span className="chip__dot" style={{ background: n.color }} aria-hidden="true" />
                  {n.label}
                </span>
              ))}
            </div>
          </div>

          <p style={{ fontSize: 18, lineHeight: 1.75, color: "var(--muted)", paddingTop: 4 }}>
            We work alongside <strong>Open Knowledge Foundation</strong> and its
            chapters worldwide, co-hosting global events like{" "}
            <strong>Open Data Day</strong>, contributing to the international{" "}
            <strong>Open Data Handbook</strong>, and bringing tools like the{" "}
            <strong>Open Data Editor</strong> to communities across Nepal and the
            wider Asia-Pacific region. This learning platform carries that mission
            forward as part of the <strong>School of Data</strong>, the global
            community that helps people use data effectively, adapted here for Nepal.
          </p>
        </div>
      </section>

      {/* ── Get in touch ─────────────────────────────────────────── */}
      <ContactSection
        id="contact"
        eyebrow="Get in touch"
        title="Work with us"
        intro="Want to partner, request a training, or just say hello? Fill in the form and we will get back to you within three working days."
        subject="Contact via OKN School website"
        typeLabel="Type of enquiry"
        typeOptions={["Training request", "Partnership", "General enquiry", "Other"]}
        messageLabel="Message"
        messagePlaceholder="Tell us how we can help. Include any details about your team, location or timing."
        submitLabel="Send message"
      />
    </div>
  );
}
