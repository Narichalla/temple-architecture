
"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Tab =
  | "home"
  | "about"
  | "sculptures"
  | "services"
  | "leadership"
  | "gallery"
  | "visit"
  | "contact";

const tabs: { label: string; id: Tab }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Sculptures", id: "sculptures" },
  { label: "Services", id: "services" },
  { label: "Leadership", id: "leadership" },
  { label: "Gallery", id: "gallery" },
  { label: "Visit", id: "visit" },
  { label: "Contact", id: "contact" },
];


const sculptures = [
  {
    name: "Ganesha",
    description: "The remover of obstacles, carefully carved in stone.",
    type: "Ganesha sculpture",
    image: "/images/heritage/temple-sculpture.jpg",
    category: "Idols",
  },
  {
    name: "Narasimha",
    description: "The powerful lion-headed form of Lord Vishnu.",
    type: "Narasimha sculpture",
    image: "/images/projects/temple-exterior.jpg",
    category: "Idols",
  },
  {
    name: "Hanuman",
    description: "A timeless symbol of strength, courage and devotion.",
    type: "Hanuman sculpture",
    image: "/images/craftsmanship/stone-carving.jpg",
    category: "Idols",
  },
  {
    name: "Temple Pillars",
    description: "Decorative columns shaped with traditional detailing.",
    type: "Temple pillars",
    image: "/images/projects/mandapa-interior.jpg",
    category: "Pillars",
  },
  {
    name: "Elephants & Animals",
    description: "Stone sculptures for temples, entrances and landscapes.",
    type: "Animal sculptures",
    image: "/images/hero/temple-hero.png",
    category: "Animals",
  },
];

const galleryItems = [
  {
    title: "Stone sculpture detail",
    category: "Idols",
    image: "/images/heritage/temple-sculpture.jpg",
  },
  {
    title: "Temple exterior",
    category: "Temple Works",
    image: "/images/projects/temple-exterior.jpg",
  },
  {
    title: "Mandapa interior",
    category: "Pillars",
    image: "/images/projects/mandapa-interior.jpg",
  },
  {
    title: "Traditional stone carving",
    category: "Idols",
    image: "/images/craftsmanship/stone-carving.jpg",
  },
  {
    title: "Temple architecture",
    category: "Temple Works",
    image: "/images/hero/temple-hero.png",
  },
  {
    title: "Carved architectural detail",
    category: "Animals",
    image: "/images/heritage/temple-sculpture.jpg",
  },
];

const services = [
  {
    number: "01",
    title: "Traditional Stone Sculpting",
    description:
      "Hand-carved granite and stone idols, traditional forms and detailed sculptural work.",
  },
  {
    number: "02",
    title: "Temple & Monumental Architecture",
    description:
      "Custom temple stonework, architectural elements and local shrine projects around Bengaluru.",
  },
  {
    number: "03",
    title: "Architectural Planning",
    description:
      "Planning for cottages, farmhouses, mud houses, bungalows and commercial spaces.",
  },
  {
    number: "04",
    title: "Interior & Garden Design",
    description:
      "Thoughtful spaces that bring natural materials, sculpture and traditional character together.",
  },
];

const process = [
  "Consultation",
  "Design",
  "Stone Selection",
  "Carving",
  "Delivery",
];

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="gold-divider" aria-hidden="true">
        <span />
      </div>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}

 const heroImages = [
  "/images/hero/temple-hero.png",
  "/images/heritage/temple-sculpture.jpg",
  "/images/craftsmanship/stone-carving.jpg",
  "/images/projects/mandapa-interior.jpg",
  "/images/projects/temple-exterior.jpg",
];


export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState("");
  const [showTop, setShowTop] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);

  // Hash and scroll effect
  useEffect(() => {
    const readHash = () => {
      const raw = window.location.hash.replace("#", "") as Tab;

      if (tabs.some((tab) => tab.id === raw)) {
        setActiveTab(raw || "home");
      }
    };

const onScroll = () => {
  setScrolled(window.scrollY > 24);
  setShowTop(window.scrollY > 500);
};

readHash();
onScroll();

window.addEventListener("hashchange", readHash);
window.addEventListener("scroll", onScroll, { passive: true });

return () => {
  window.removeEventListener("hashchange", readHash);
  window.removeEventListener("scroll", onScroll);
};
}, []);

// Hero image slider effect
useEffect(() => {
  const interval = window.setInterval(() => {
    setHeroIndex((current) => (current + 1) % heroImages.length);
  }, 5000);

  return () => window.clearInterval(interval);
}, []);

const filteredGallery = useMemo(
  () =>
    galleryFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === galleryFilter),
  [galleryFilter],
);


  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (lightboxIndex === null) return;

      if (event.key === "Escape") {
        setLightboxIndex(null);
      }

      if (event.key === "ArrowRight") {
        setLightboxIndex(
          (current) =>
            current === null
              ? null
              : (current + 1) % filteredGallery.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setLightboxIndex(
          (current) =>
            current === null
              ? null
              : (current - 1 + filteredGallery.length) %
                filteredGallery.length,
        );
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filteredGallery.length]);

  const navigate = (tab: Tab) => {
    setActiveTab(tab);
    setMenuOpen(false);

    window.history.replaceState(null, "", `#${tab}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const enquire = (type: string) => {
    setSelectedType(type);
    navigate("contact");
  };

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const type = String(data.get("type") || "");
    const size = String(data.get("size") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(
      `Enquiry: ${type || "Stone work"} — ${name}`,
    );

    const body = encodeURIComponent(
      `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nType of work: ${type}\nApprox. size: ${size}\n\nMessage:\n${message}`,
    );

    // Opens the visitor's configured email application.
    // The email is not sent automatically.
    window.location.href =
      `mailto:YOUR-BUSINESS-EMAIL@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      {/* HEADER */}
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner">
          <button
            className="brand"
            onClick={() => navigate("home")}
            aria-label="Sri Sankara Silpa Sala home"
          >
            <span className="brand-mark">ॐ</span>

            <span className="brand-copy">
              <strong>Sri Sankara</strong>
              <em>Silpa Sala</em>
            </span>
          </button>

          <nav
            className={`main-nav ${menuOpen ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={
                  activeTab === tab.id ? "nav-link active" : "nav-link"
                }
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}

            <button
              className="button button-primary nav-quote"
              onClick={() => navigate("contact")}
            >
              Get a Quote
            </button>
          </nav>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* HOME */}
      {activeTab === "home" && (
        <>
          <section className="hero" id="home">
            {/* <div className="hero-image" /> */}
            <div className="hero-slider">
  {heroImages.map((image, index) => (
    <img
      key={image}
      src={image}
      alt="Traditional temple architecture"
      className={`hero-slide ${index === heroIndex ? "active" : ""}`}
    />
  ))}
</div>
            <div className="hero-shade" />
            <div className="hero-glow" />

            <div className="hero-content">
              <p className="hero-welcome">
                🙏 &nbsp; WELCOME TO OUR SCULPTING YARD
              </p>

              <h1>
                <span>Sri Sankara</span>
                <span>Silpa Sala</span>
              </h1>

              <p className="hero-kicker">
                TRADITIONAL SHILPA <i /> HOSKOTE
              </p>

              <div className="gold-divider hero-divider">
                <span />
              </div>

              <p className="hero-description">
                Hand-carved stone sculptures and temple architecture,
                <br className="desktop-break" /> rooted in tradition.
              </p>

              <div className="hero-actions">
                <button
                  className="button button-primary"
                  onClick={() => navigate("sculptures")}
                >
                  View Sculptures
                </button>

                <button
                  className="button button-outline"
                  onClick={() => navigate("contact")}
                >
                  Get a Quote
                </button>
              </div>
            </div>

            <div className="hero-bottom-note">
              CRAFTED WITH DEVOTION · BUILT TO ENDURE
            </div>
          </section>

          <section className="highlights-wrap">
            <div className="highlights">
              <article className="highlight-card">
                <span className="line-icon">✧</span>
                <h3>Sculptures</h3>
                <p>Granite and stone idols</p>
              </article>

              <article className="highlight-card">
                <span className="line-icon">⌂</span>
                <h3>Temple Works</h3>
                <p>Custom architectural stonework</p>
              </article>

              <article className="highlight-card">
                <span className="line-icon">◷</span>
                <h3>Visit Us</h3>
                <p>10:00 AM – 6:00 PM</p>
              </article>

              <article className="highlight-card">
                <span className="line-icon">⌖</span>
                <h3>Location</h3>
                <p>Hoskote, NH 75</p>
              </article>
            </div>
          </section>

          <section className="section section-dark preview-about">
            <div className="container split-layout">
              <div>
                <p className="eyebrow">OUR HERITAGE</p>

                <h2 className="display-title">
                  A living tradition,
                  <br />
                  <span>carved in stone.</span>
                </h2>

                <p className="body-copy">
                  Rooted in the Sthapathi tradition, Sri Sankara Silpa Sala
                  brings together traditional knowledge, skilled hands and
                  enduring stone.
                </p>

                <button
                  className="text-link"
                  onClick={() => navigate("about")}
                >
                  Discover our story <span>↗</span>
                </button>
              </div>

              <div className="image-frame">
                <img
                  src="/images/heritage/temple-sculpture.jpg"
                  alt="Traditional South Indian stone sculpture"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          <section className="section section-black">
            <div className="container">
              <SectionHeading
                eyebrow="SELECTED CRAFT"
                title="Sculptures of devotion"
                subtitle="Explore traditional forms shaped with care, patience and precision."
              />

              <div className="sculpture-grid home-sculpture-grid">
                {sculptures.slice(0, 3).map((item) => (
                  <article className="sculpture-card" key={item.name}>
                    <div className="card-image">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                      />
                    </div>

                    <div className="card-content">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>

                      <button
                        className="text-link"
                        onClick={() => enquire(item.type)}
                      >
                        Enquire <span>↗</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              <div className="center-action">
                <button
                  className="button button-outline"
                  onClick={() => navigate("sculptures")}
                >
                  Explore Sculptures
                </button>
              </div>
            </div>
          </section>

          <section className="section section-dark">
            <div className="container gallery-preview">
              <div>
                <p className="eyebrow">THE WORK</p>

                <h2 className="display-title">
                  Craftsmanship
                  <br />
                  <span>in every detail.</span>
                </h2>

                <p className="body-copy">
                  A glimpse into the forms, textures and spaces shaped by our
                  workshop.
                </p>

                <button
                  className="text-link"
                  onClick={() => navigate("gallery")}
                >
                  View gallery <span>↗</span>
                </button>
              </div>

              <div className="preview-mosaic">
                <img
                  src="/images/projects/mandapa-interior.jpg"
                  alt="Carved temple mandapa interior"
                  loading="lazy"
                />

                <img
                  src="/images/projects/temple-exterior.jpg"
                  alt="Temple exterior stone architecture"
                  loading="lazy"
                />
              </div>
            </div>
          </section>
        </>
      )}

      {/* ABOUT */}
      {activeTab === "about" && (
        <section className="page-section section-black" id="about">
          <div className="container">
            <SectionHeading
              eyebrow="OUR HERITAGE"
              title="Carving in the Sthapathi Tradition"
              subtitle="Traditional knowledge. Patient hands. Stone shaped to endure."
            />

            <div className="split-layout about-layout">
              <div className="about-copy">
                <p className="eyebrow">SRI SANKARA SILPA SALA</p>

                <h3 className="display-title small-title">
                  A heritage of <span>temple craft.</span>
                </h3>

                <p className="body-copy">
                  Sri Sankara Silpa Sala was established by S.M. Ganapathi
                  Sthapathi and Shanmugam Sthapathi in Kanchipuram, offering
                  temple design and construction.
                </p>

                <p className="body-copy">
                  At our Hoskote outdoor sculpting yard, artisans hand-carve
                  granite and stone into deity idols, temple pillars and animal
                  sculptures.
                </p>

                <p className="body-copy">
                  Our work honours the character of traditional South Indian
                  temple architecture while shaping each commission to its
                  intended place and purpose.
                </p>
              </div>

              <div className="image-frame tall-frame">
                <img
                  src="/images/heritage/temple-sculpture.jpg"
                  alt="Stone sculpture from South Indian temple heritage"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SCULPTURES */}
      {activeTab === "sculptures" && (
        <section className="page-section section-black" id="sculptures">
          <div className="container">
            <SectionHeading
              eyebrow="OUR SCULPTURES"
              title="Forms shaped by devotion"
              subtitle="Each piece is made to order. Discuss your requirements with our team."
            />

            <div className="sculpture-grid">
              {sculptures.map((item) => (
                <article className="sculpture-card" key={item.name}>
                  <div className="card-image">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                    />
                  </div>

                  <div className="card-content">
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>

                    <button
                      className="button button-outline button-small"
                      onClick={() => enquire(item.type)}
                    >
                      Enquire
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p className="pricing-note">
              All work is custom-priced. Pricing depends on design, dimensions,
              stone selection and detailing.
            </p>
          </div>
        </section>
      )}

      {/* SERVICES */}
      {activeTab === "services" && (
        <section className="page-section section-dark" id="services">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT WE DO"
              title="Craft, architecture & design"
              subtitle="From a single carved form to a complete architectural vision."
            />

            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <button
                    className="text-link"
                    onClick={() => enquire(service.title)}
                  >
                    Discuss this service <span>↗</span>
                  </button>
                </article>
              ))}
            </div>

            <div className="process-block">
              <p className="eyebrow">HOW WE WORK</p>
              <h3>From first conversation to finished craft</h3>

              <div className="process-strip">
                {process.map((step, index) => (
                  <div className="process-step" key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* LEADERSHIP */}
      {activeTab === "leadership" && (
        <section className="page-section section-black" id="leadership">
          <div className="container">
            <SectionHeading
              eyebrow="THE PEOPLE BEHIND THE CRAFT"
              title="Leadership"
              subtitle="Guided by experience and a commitment to traditional shilpa."
            />

            <div className="leadership-grid">
              <article className="leader-card">
                <span className="leader-monogram">GS</span>
                <p className="eyebrow">MANAGING DIRECTOR</p>
                <h3>Ganapathi Shankar</h3>
                <p>Stewardship and direction for the workshop and its work.</p>
              </article>

              <article className="leader-card">
                <span className="leader-monogram">JG</span>
                <p className="eyebrow">DIRECTOR</p>
                <h3>Jayendran Ganapathi Stapathy</h3>
                <p>
                  Continuing the practice and values of traditional stone
                  craft.
                </p>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* GALLERY */}
      {activeTab === "gallery" && (
        <section className="page-section section-dark" id="gallery">
          <div className="container">
            <SectionHeading
              eyebrow="A VISUAL JOURNEY"
              title="Gallery"
              subtitle="A selection of sculptural forms and architectural details."
            />

            <div
              className="gallery-filters"
              role="group"
              aria-label="Filter gallery"
            >
              {["All", "Idols", "Pillars", "Animals", "Temple Works"].map(
                (filter) => (
                  <button
                    key={filter}
                    className={
                      galleryFilter === filter
                        ? "filter-button selected"
                        : "filter-button"
                    }
                    onClick={() => {
                      setGalleryFilter(filter);
                      setLightboxIndex(null);
                    }}
                  >
                    {filter}
                  </button>
                ),
              )}
            </div>

            <div className="gallery-grid">
              {filteredGallery.map((item, index) => (
                <button
                  className="gallery-item"
                  key={`${item.title}-${index}`}
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Open ${item.title} image`}
                >
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span>{item.title}</span>
                </button>
              ))}
            </div>

            {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
              <div
                className="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Gallery image viewer"
                onClick={() => setLightboxIndex(null)}
              >
                <button
                  className="lightbox-close"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery"
                >
                  ×
                </button>

                <button
                  className="lightbox-arrow previous"
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredGallery.length) %
                        filteredGallery.length,
                    );
                  }}
                  aria-label="Previous image"
                >
                  ‹
                </button>

                <figure onClick={(event) => event.stopPropagation()}>
                  <img
                    src={filteredGallery[lightboxIndex].image}
                    alt={filteredGallery[lightboxIndex].title}
                  />
                  <figcaption>
                    {filteredGallery[lightboxIndex].title}
                  </figcaption>
                </figure>

                <button
                  className="lightbox-arrow next"
                  onClick={(event) => {
                    event.stopPropagation();
                    setLightboxIndex(
                      (lightboxIndex + 1) % filteredGallery.length,
                    );
                  }}
                  aria-label="Next image"
                >
                  ›
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* VISIT */}
      {activeTab === "visit" && (
        <section className="page-section section-black" id="visit">
          <div className="container">
            <SectionHeading
              eyebrow="FIND OUR WORKSHOP"
              title="Visit Sri Sankara Silpa Sala"
              subtitle="Visit or consult us directly for a quote."
            />

            <div className="visit-layout">
              <div className="visit-details">
                <div className="detail-block">
                  <span className="detail-label">ADDRESS</span>
                  <p>
                    Sy. No. 6, NH 75 (Old Madras Road), M Hosahalli, Hoskote,
                    Karnataka 562114.
                  </p>
                </div>

                <div className="detail-block">
                  <span className="detail-label">WORKSHOP HOURS</span>
                  <p>10:00 AM to 6:00 PM</p>
                </div>

                <div className="detail-block">
                  <span className="detail-label">ACCESSIBILITY</span>
                  <p>Wheelchair-accessible entrance and parking.</p>
                </div>

                <button
                  className="button button-primary"
                  onClick={() =>
                    window.open(
                      "https://www.google.com/maps/search/?api=1&query=Sy.+No.+6%2C+NH+75%2C+M+Hosahalli%2C+Hoskote%2C+Karnataka+562114",
                      "_blank",
                      "noopener,noreferrer",
                    )
                  }
                >
                  Get Directions ↗
                </button>
              </div>

              <div className="map-frame">
                <iframe
                  title="Map to Sri Sankara Silpa Sala, Hoskote"
                  src="https://www.google.com/maps?q=M%20Hosahalli%2C%20Hoskote%2C%20Karnataka%20562114&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      {activeTab === "contact" && (
        <section className="page-section section-dark" id="contact">
          <div className="container">
            <SectionHeading
              eyebrow="START A CONVERSATION"
              title="Tell us about your project"
              subtitle="Share a few details. We can discuss the design, material and next steps."
            />

            <div className="contact-layout">
              <div className="contact-intro">
                <p className="eyebrow">SRI SANKARA SILPA SALA</p>

                <h3 className="display-title small-title">
                  Let's shape
                  <br />
                  <span>something lasting.</span>
                </h3>

                <p className="body-copy">
                  For sculpture commissions, temple stonework or architectural
                  enquiries, send us your requirements.
                </p>

                <div className="contact-detail">
                  <span className="detail-label">VISIT</span>
                  <p>M Hosahalli, Hoskote, Karnataka 562114</p>
                </div>

                <div className="contact-detail">
                  <span className="detail-label">HOURS</span>
                  <p>10:00 AM – 6:00 PM</p>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContact}>
                <div className="form-grid">
                  <label>
                    Name
                    <input
                      name="name"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </label>

                  <label>
                    Phone
                    <input
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      required
                    />
                  </label>

                  <label>
                    Email
                    <input
                      name="email"
                      type="email"
                      placeholder="Your email address"
                    />
                  </label>

                  <label>
                    Type of work
                    <select
                      name="type"
                      value={selectedType}
                      onChange={(event) => setSelectedType(event.target.value)}
                      required
                    >
                      <option value="">Select work type</option>
                      <option>Ganesha sculpture</option>
                      <option>Narasimha sculpture</option>
                      <option>Hanuman sculpture</option>
                      <option>Temple pillars</option>
                      <option>Animal sculptures</option>
                      <option>Traditional Stone Sculpting</option>
                      <option>Temple & Monumental Architecture</option>
                      <option>Architectural Planning</option>
                      <option>Interior & Garden Design</option>
                      <option>Other</option>
                    </select>
                  </label>
                </div>

                <label>
                  Approximate size
                  <input
                    name="size"
                    type="text"
                    placeholder="e.g. 3 ft high, or not decided"
                  />
                </label>

                <label>
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about your project..."
                    required
                  />
                </label>

                <button
                  className="button button-primary submit-button"
                  type="submit"
                >
                  Prepare Email Enquiry <span>↗</span>
                </button>

                <p className="form-note">
                  Submitting opens your email application with your enquiry
                  details. Your message is not sent until you press Send in
                  that application.
                </p>
              </form>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-brand-line">
                <span className="brand-mark">ॐ</span>

                <span className="brand-copy">
                  <strong>Sri Sankara</strong>
                  <em>Silpa Sala</em>
                </span>
              </div>

              <p>
                Hand-carved stone sculptures and temple architecture, rooted
                in South Indian tradition.
              </p>
            </div>

            <div>
              <p className="footer-heading">EXPLORE</p>

              <div className="footer-links">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => navigate(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="footer-heading">VISIT</p>

              <p className="footer-address">
                Sy. No. 6, NH 75 (Old Madras Road), M Hosahalli, Hoskote,
                Karnataka 562114.
              </p>

              <p className="footer-address">10:00 AM – 6:00 PM</p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Sri Sankara Silpa Sala</span>
            <span>TRADITIONAL SHILPA · HOSKOTE</span>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          className="back-to-top"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </main>
  );
}
